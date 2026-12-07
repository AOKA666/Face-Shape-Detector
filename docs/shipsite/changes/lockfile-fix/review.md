# 审查记录：锁文件修复可合并确认（lockfile-fix）

- Change：补齐依赖锁文件，修复构建安装失败（chg_8609e5cfb76944a1a62a / 集成分支 shipsite/change-chg-cea5e176c484414e977d-v2）
- Task：task_a8c3c8d1869849fb914c（审查锁文件修复证据并确认可合并，risk: low）
- 审查基线提交：8a385a8ebe77c78abdfa939cfd76c188002a816d
- 被审查产物：gen-lockfile 任务提交（commit 06279e4c6e99，1 个文件 / 0 处编辑）
- Required check：repository CI (shipsite-check) —— 由运行时/CI 执行并记录，本文件不自报构建结果

## 1. 审查项与结论

| 审查项 | 结论 | 证据 |
| --- | --- | --- |
| Diff 限于 package-lock.json（及文档产物），无依赖范围改动 | 通过 | 生成补丁为 1 个文件、0 处编辑（运行日志第 1 次尝试）；package.json 全文已加载，依赖范围与基线一致，未被改动；本审查任务自身仅新增本文件 |
| package-lock.json 存在于仓库根目录 | 通过【静态-索引确认】 | 基线 8a385a8ebe77 快照的文件索引包含根目录 package-lock.json |
| lockfile 与 package.json 一致 | 由 required check / DevLoop 的 `npm ci` 裁决，不自报 | `npm ci` 在 lockfile 与 package.json 不同步时报 EUSAGE 并失败；npm ci 通过即一致性通过（对应 §3.0） |
| npm ci 证据可复现 | 复验步骤明确（§3.0） | DevLoop 每轮工作副本准备阶段即执行 `npm ci`；集成已成功完成，锁文件进入集成分支后由下一轮准备阶段自然复验 |
| 无无关依赖漂移 | 通过 | 补丁仅含锁文件一个文件；pnpm-lock.yaml 为历史遗留，未被触碰；.gitignore 无锁文件忽略（见 verification.md §2.1） |
| 无应用代码改动混入 | 通过 | PR changed-files 预期为 {package-lock.json, docs/shipsite/changes/lockfile-fix/**}；未触碰 app/**、components/**、lib/**、next.config.mjs、.github/workflows/** |

## 2. 静态核验明细

- 集成记录：`shipsite/task-414e977d-4b1e9aa6-a1 → shipsite/change-chg-cea5e176c484414e977d-v2 (8a385a8ebe77)`，集成在固定基线上干净完成，无冲突记录。
- package.json（全文已核对）：scripts 含 `build: next build`，构建入口存在；依赖范围与修复前一致，未借机调整任何版本范围。
- 已知非常规声明（沿用 analysis.md 记录，不阻塞本次合并）：
  - `vue-router: latest` 为非确定性范围，锁文件生成后已固定为解析版本，建议后续改为固定范围；
  - `react`/`react-dom` `^19` 与 `@types/react`/`@types/react-dom` `^18` 主版本不一致，`npm ci` 不受影响（next.config.mjs 已 `ignoreBuildErrors: true`），仅记录为隐患。

## 3. 运行时复验步骤

### 3.0 `npm ci` 一致性裁决

```bash
npm --version
node -e "const l=require('./package-lock.json');console.log(l.lockfileVersion, Object.keys(l.packages||{}).length)"
npm ci
```

- 判定：退出码 0、无 EUSAGE/EINVALIDLOCKFILE；Node 22（npm 10+）支持 lockfileVersion 3，兼容流水线。

### 3.1 构建与预览

- `npm run build` 与预览部署由 required check（shipsite-check）及运行时部署流程执行并记录，本文件不自报结果。

## 4. 审查结论（Sign-off）

- **通过，确认可合并**：改动面纯净（仅锁文件 + 文档），依赖范围零改动，无依赖漂移；锁文件已进入集成分支，DevLoop 准备阶段的 `npm ci`、构建与预览部署由 required check 和运行时按 §3 步骤裁决与记录。
- 本签-off 解除对预览部署与后续首页本地检测改动（chg_8609e5cfb76944a1a62a）PR 创建/合并的阻塞；若 required check 出现非预期失败（如 EINTEGRITY/EUSAGE），本结论作废并重新审查。
