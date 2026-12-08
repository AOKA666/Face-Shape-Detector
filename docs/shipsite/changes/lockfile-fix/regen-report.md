# 重生成 package-lock.json 报告：移除 vue-router + 锁文件重建（lockfile-fix / regen）

- Change：修复正式站部署：重新生成依赖锁文件
- Task：task_b12a174c701d4232b9cb（重新生成 package-lock.json 并移除 vue-router，risk: medium）
- 基线提交：2332ec72ee19d035578d283c08ed5064a155362f
- 本补丁文件清单：package.json（1 处编辑，见 §1）+ 本报告（新增）；package-lock.json 本轮不改写，原因见 §3

## 0. 证据标注约定

| 标注 | 含义 |
| --- | --- |
| 【静态-已验证】 | 证据来自本任务快照（基线 2332ec72ee19）实际加载的文件内容 |
| 【静态-索引确认】 | 文件在仓库索引中，本快照未加载完整内容 |
| 【运行时-待回填 R#】 | 需真实 npm 环境执行；给出可复现步骤与判定标准，执行后回填 |

本报告不虚构任何命令输出；锁文件与构建证据必须来自真实运行时。

## 1. package.json diff 摘要【静态-已验证】

- 唯一改动：dependencies 移除一行 `"vue-router": "latest",`（原位于 `"vaul": "^0.9.9"` 与 `"zod": "3.25.67"` 之间）。
- 其余零改动：`react`/`react-dom` 保持 `18.3.1`，`next` 保持 `14.2.25`，scripts 与 devDependencies 不变。
- 理由：vue-router 是 Vue 生态路由库，本仓库为 React/Next.js 项目且代码零引用（见 §2），属无效依赖。

## 2. vue-router 引用扫描

- 【静态-已验证】快照已加载内容逐文件核对 `app/**`、`components/**`、`lib/**`、`hooks/**`（另核 `scripts/generate-icons.mjs`、`next.config.mjs`、`tsconfig.json`、`README.md`）：**零 `vue-router` 引用**（无 import / require / 字符串引用）。
- 快照中 `vue-router` 仅出现在：`package.json`（本次已移除）与 `docs/shipsite/changes/lockfile-fix/analysis.md`、`review.md` 的历史记录性文字（不参与构建）。
- 【静态-索引确认】部分文件仅存在于索引（如 `app/page.tsx`、`app/layout.tsx`、`lib/face-detect/engine.ts`、`lib/blog-posts.ts` 等，未加载内容），运行时按下述命令复核：

```bash
grep -RIn --exclude-dir=node_modules -e 'vue-router' app components lib hooks scripts
# 判定：无输出、退出码 1 = 代码目录无引用
grep -n 'vue-router' package.json
# 判定：无输出 = 依赖已移除；package-lock.json 残留条目在 §3 重生成后消失
```

## 3. package-lock.json 重生成（必须由真实 npm 执行）

### 3.1 现状与为什么本轮不提交手写锁文件

- 现状【静态-索引确认 + Change 描述】：主分支 `package-lock.json` 为残缺文件——仅含根条目、无任何 `node_modules/*` 已解析包，且与 package.json 漂移（锁文件记录 react `^19`，package.json 为 `18.3.1`，多个依赖版本不符）。
- 合法锁文件必须包含 registry 解析版本与逐包 sha512 integrity；伪造哈希会在 `npm ci` 报 EINTEGRITY，伪造版本树会报 EUSAGE（沿用 analysis.md §2 结论）。本 Agent 运行无 npm/registry 环境，无法产出真实解析树，故不手写、不改写锁文件，由运行时按 §3.2 生成并提交。

### 3.2 运行时执行步骤

```bash
# 1) 删除残缺锁文件并按 package.json 重生成完整解析树
rm package-lock.json
npm install --package-lock-only
# 或等价：npm install（同时写入 node_modules）

# 2) 一致性裁决：npm ci 通过 = 锁文件与 package.json 逐项一致
npm ci

# 3) 静态导出构建（含 scripts/generate-icons.mjs 生成 public/logo.png、
#    public/apple-touch-icon.png、public/icon-192.png）
npm run build
```

### 3.3 判定标准

| 步骤 | 判定 | 对应验收 |
| --- | --- | --- |
| `npm install --package-lock-only` | 生成含根条目 + 全量 `node_modules/**` 的锁文件；`react` 解析为 `18.3.1`（^19 漂移消除）；无 `vue-router` 条目 | 锁文件与 package.json 逐项一致 |
| `npm ci` | 退出码 0，无 EUSAGE / EINVALIDLOCKFILE | 安装阶段通过 |
| `npm run build` | 退出码 0；日志含三条 `generated *.png` 与静态导出路由清单 | 构建完整通过；`/logo.png`、`/apple-touch-icon.png` 由 `out/` 提供 |

- Node/npm 沿用流水线版本（Node 22 / npm 10+，支持 lockfileVersion 3）。
- 构建与部署结果由 required check（shipsite-check：`npm ci && npm run build`）与运行时部署流程执行并记录，本文件不自报。
- `pnpm-lock.yaml` 为历史遗留且不在本任务可写范围，npm ci 不读取它，不删除、不修改。

## 4. 回填记录

| 槽位 | 证据类型 | 日期 | 结果 | 备注 |
| --- | --- | --- | --- | --- |
| R1 | `npm install --package-lock-only` 后锁文件统计（lockfileVersion、packages 数、react 解析版本、无 vue-router） | 待执行 | — | 运行时回填 |
| R2 | `npm ci` 成功日志摘录 | 待执行 | — | required check |
| R3 | `npm run build` 成功日志摘录（含图标生成三行） | 待执行 | — | required check |

## 5. 结论

- 已完成：vue-router 从 package.json 移除；代码引用扫描在快照加载范围内为零引用（§2）。
- 待运行时：按 §3.2 重生成 package-lock.json 并执行 `npm ci && npm run build`，回填 R1–R3。在锁文件重生成完成前，required check 仍会因锁文件与 package.json 不同步而失败——该失败在本补丁之前即存在（残缺锁文件 + react ^19 漂移），本补丁未引入新的失败路径。
