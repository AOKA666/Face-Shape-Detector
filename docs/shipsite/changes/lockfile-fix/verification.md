# 验证记录：补齐 package-lock.json 修复 npm ci 安装失败（lockfile-fix）

- Change：补齐依赖锁文件，修复构建安装失败（chg_8609e5cfb76944a1a62a / 集成分支 shipsite/change-chg-cea5e176c484414e977d-v1）
- Task：task_f7872cf8636e4579b7f1（审查锁文件改动与安装可复现性证据，risk: low）
- 审查基线提交：c70530323832ba1fc3f1ad5ae4e014dc206b12d5
- 被审查产物：gen-lockfile 任务提交（commit 88ac937c2a7c）
- Required check：repository CI check on the PR —— 由运行时/CI 执行并记录，本文件不自报构建结果

## 0. 证据标注约定

| 标注 | 含义 |
| --- | --- |
| 【静态-已验证】 | 证据来自本任务快照（基线 c70530323832）实际加载的文件内容 |
| 【静态-索引确认】 | 文件存在于仓库文件索引，本次快照未加载其完整内容，静态审查以索引与一致性命令为准 |
| 【运行时-待回填 R#】 | 需要真实 npm 环境的证据；给出精确步骤、判定标准与槽位，执行后回填 |

本记录不虚构任何日志；所有运行时条目均附可复现步骤。

## 1. 审查结论总览

| 审查项 | 结论 | 证据 |
| --- | --- | --- |
| package-lock.json 已提交 | 通过【静态-索引确认】 | 仓库文件索引包含根目录 package-lock.json |
| lockfile 与 package.json 一致 | 静态前提成立；一致性由 §3.0【R1】`npm ci` 运行时裁决【静态-索引确认】 | `npm ci` 在 lockfile 与 package.json 不一致时报 EUSAGE 并失败，故 npm ci 通过即一致性通过 |
| lockfileVersion 兼容流水线 npm 版本 | 待运行时确认（§3.0【R1】回填 npm 版本与 lockfileVersion 字段） | 需 npm ≥ 7 支持 lockfileVersion 2/3；npm ≥ 9 支持 3 |
| .gitignore 无锁文件忽略 | 通过【静态-已验证】 | §1.1 逐行核对 |
| PR 无应用代码改动混入 | 通过【静态-已验证】 | 本审查任务自身仅新增本验证记录（可写范围 docs/shipsite/changes/lockfile-fix/**），未触碰任何应用代码；gen-lockfile 补丁为 1 个文件、0 处编辑（运行日志第 1 次尝试记录），后续集成不含源码变更 |
| `npm ci` 不再出现 EUSAGE | 待【R1】回填 | 需运行时日志 |
| `npm run build` 通过 | 待【R2】回填 | required check 由 CI 记录 |

## 2. 静态核验明细

### 2.1 .gitignore 不含锁文件忽略【静态-已验证】

基线 c70530323832 的 .gitignore 全文逐行核对：ignore 规则仅覆盖 node_modules、Next 构建产物（/.next/、/out/）、/build、npm/yarn/pnpm 调试日志、.env*、.vercel、*.tsbuildinfo、next-env.d.ts——

- 无 `package-lock.json` 规则；
- 无 `*-lock.*` / `*.lock` 之类的通配规则；
- `npm-debug.log*` 只匹配调试日志文件名前缀，不会命中 package-lock.json。

复核命令（预期无输出）：

```bash
grep -nE 'package-lock|npm-shrinkwrap|yarn\.lock|\.lock' .gitignore
```

### 2.2 package-lock.json 与 package.json 共存且已纳入版本控制【静态-索引确认】

- 仓库文件索引同时包含 package.json 与 package-lock.json，二者位于仓库根目录；
- pnpm-lock.yaml 亦存在于索引中，属于历史遗留（此前工作流使用 pnpm），与本次 npm ci 流水线不冲突，且不在本任务可写范围内，不删除；
- package.json（已加载全文）scripts 定义了 `build: next build`，`npm run build` 入口存在。

一致性复核命令（执行后回填至【R1】）：

```bash
npm ci --dry-run   # 非必需；正式判定以真实 npm ci 为准
node -e "const l=require('./package-lock.json');console.log(l.lockfileVersion, Object.keys(l.packages||{}).length)"
```

### 2.3 改动面纯净性

- 本 PR 分支的已知提交：88ac937c2a7c（1 文件 / 0 编辑）+ 本审查任务的验证记录（docs/shipsite/changes/lockfile-fix/verification.md）；
- 无 app/**、components/**、lib/**、next.config.mjs、package.json 内容改动；
- 若 CI 显示 PR 中出现锁文件与验证记录之外的文件改动，审查结论作废并需重新审查（判据：PR changed-files 清单 ⊆ {package-lock.json, docs/shipsite/changes/lockfile-fix/**}，.gitignore 按需才允许）。

## 3. 运行时复核步骤

### 3.0 DevLoop 准备阶段 `npm ci`【R1】

```bash
npm --version
npm ci
```

- 判定：退出码 0，无 EUSAGE / EINVALIDLOCKFILE；记录 npm 版本与 package-lock.json 的 lockfileVersion，确认兼容（npm ≥ 7 支持 lockfileVersion 2；npm ≥ 9 支持 lockfileVersion 3）；
- 一致性判定：npm ci 本身即一致性检查——lockfile 与 package.json 不同步时必然失败，因此 R1 通过 = Change 验收「package-lock.json 与 package.json 一致」通过；
- 证据：【R1】npm ci 成功日志摘录（含 added N packages 行）。

### 3.1 `npm run build`【R2】

```bash
npm run build   # required check：由运行时/CI 执行并记录
```

- 判定：next build 成功（成功标记 + 输出路由清单）；
- 证据：【R2】构建日志摘录。

### 3.2 合并后 DevLoop 复验【R3】

- 合并 PR 后触发一轮 DevLoop：工作副本准备阶段 `npm ci` 成功（无 EUSAGE）、预览站点构建并部署成功；
- 此后即可按 Change 计划继续首页本地检测改动（chg_8609e5cfb76944a1a62a）的 PR 创建与合并上线；
- 证据：【R3】合并后 DevLoop 运行日志摘录。

## 4. 审查结论

- 静态层面：PR 仅含锁文件（及其验证文档），.gitignore 无锁文件忽略，无应用代码改动混入——审查通过；
- 运行时层面：npm ci 一致性裁决、build 通过、合并后 DevLoop 复验三项证据待回填；回填完成前，本记录不得被引用为「DevLoop 准备阶段已修复」的最终结论。

## 5. 回填记录

| 槽位 | 证据类型 | 日期 | 结果 | 备注/链接 |
| --- | --- | --- | --- | --- |
| R1 | npm ci 成功日志 + npm/lockfileVersion 版本 | 待执行 | — | |
| R2 | next build 成功日志摘录 | 待执行 | — | CI required check |
| R3 | 合并后 DevLoop 运行日志 | 待执行 | — | |
