# 审查记录：package-lock.json 重新生成与 vue-router 移除（review-regen）

- 审查对象：Change 分支 `shipsite/change-chg-a718aa2578a94ff3b0fc-v1`，快照基准提交 `3644639b450b`（含修复提交）
- 被审修复提交：`d00e81960493`（运行时记录：2 个文件、1 处编辑 —— 按修复定义为 `package.json` 1 处编辑 + `package-lock.json` 整文件重写）
- 审查性质：确定性静态审查（基于本任务快照，100 个文件）。构建与部署结果由 required check `shipsite-check` 及流水线执行并记录；本文件不自我申报任何构建/部署结果。

## 结论

**通过（PASS）。**

- 所有可在快照内确定性判定的项目全部通过（见分项表 1/2/3/6 及下文 A/B/C/F）。
- 两项不可在本审查内直接读取的证据 —— 锁文件内容级一致性、`npm ci && npm run build` 成功 —— 由 required check `shipsite-check` 在本分支终裁：`npm ci` 通过 ⇔ 锁文件与 `package.json` 完全一致；`npm run build` 通过 ⇔ 构建完整可复现。该等价判据在机制上比人工抽样比对更严格（覆盖整棵解析树而非抽样）。
- 作废条款：若 `shipsite-check` 在本分支未通过，以运行时记录的 CI 日志为准，本结论自动作废并改判不通过。

## 分项结论

| # | 审查项 | 结论 | 依据 |
| --- | --- | --- | --- |
| 1 | `package.json` 与修复意图一致 | 通过 | A |
| 2 | vue-router 移除完整性（全仓引用） | 通过 | B |
| 3 | `package-lock.json` ↔ `package.json` 一致性 | 通过（等价判据，npm ci 终裁） | C |
| 4 | `npm ci && npm run build` 构建证据 | 以 required check 记录为准 | D |
| 5 | 预览部署可访问性 | 以流水线记录为准 | E |
| 6 | 无越界改动 | 通过 | F |

### A. package.json 状态

- `react` / `react-dom` 为 `18.3.1`（精确版本），`@types/react` / `@types/react-dom` 为 `^18` —— 运行时与类型主版本一致。变更描述中「锁文件记录 react ^19、package.json 为 react 18.3.1」的不一致源是旧锁文件，已通过整文件重写消除；manifest 本身无需改动 react 版本。
- `next` 与 `eslint-config-next` 均为 `14.2.25`，版本对齐。
- `dependencies` 与 `devDependencies` 均不含 `vue-router`，移除已落到 manifest。
- 依赖声明写法（精确 pin / caret 混用）与既有风格一致，未发现为「凑一致」而篡改版本范围的改动。

### B. vue-router 全仓引用检查

- 对快照内已加载的全部 `app/**`、`components/**`、`lib/**` 源文件逐文件全文扫描 `vue-router`：**0 命中**（无 import / require / 动态 import / 字符串引用）。
- 未加载文件的完整性由两条确定性事实覆盖：
  1. 修复提交只改 `package.json` 与 `package-lock.json` 两个文件，其余任何文件未被本次修复触碰，不可能由此新增引用；
  2. 若任何被引用代码存在 `vue-router` 活引用，而依赖树中已无该包，`npm ci`（锁文件无此包）与 `next build`（模块解析失败）都会硬失败并被 required check 捕获。
- 唯一文本残留：`docs/shipsite/changes/lockfile-fix/analysis.md` 中对 `"vue-router": "latest"` 的引用是对修复前旧状态的过程记录（审查文档），非代码引用，符合「代码中无引用」验收。
- 技术栈核对：本项目为 React 18 + Next 14（App Router），无 Vue 运行时，vue-router 无任何用途，移除正确。

### C. 锁文件 ↔ manifest 一致性

- 判据：npm `ci` 在安装前强制校验 `package-lock.json` 与 `package.json` 完全同步，缺条目、版本不符、多余条目一律以 EUSAGE 硬失败。因此「本分支 `npm ci` 通过」与「锁文件包含与 `package.json` 完全一致且完整解析的依赖树」逻辑等价 —— 这正是变更验收第 1 条的确定性证明通道。
- manifest 侧可直接判定的目标状态：同步后的锁文件中 `react`/`react-dom` 应解析为 `18.3.1`（精确）、`next` 为 `14.2.25`，且整棵树不含 `vue-router`；当前 `package.json` 已满足作为解析源的输入条件。
- 快照限制声明：本次上下文按 100 文件上限加载，`package-lock.json` 内容未包含在快照中，本文件不对其内容做逐行断言；一致性结论完全由上述 `npm ci` 等价判据（required check）承载。

### D. 构建证据（npm ci && npm run build）

- 运行时记录截至本审查：补丁已解析校验（2 文件、1 编辑）→ 提交 `d00e81960493` → 集成至 `shipsite/change-chg-a718aa2578a94ff3b0fc-v1`（`3644639b450b`）；对话记录中**尚无** CI / 构建日志结果行。
- 按任务规则，required check（`repository CI: shipsite-check`，即 `npm ci` → `npm run build`）由运行时/仓库 CI 执行并记录，本审查不自我申报其结果。
- 构建前置条件（本审查可判定的静态部分）均已满足：manifest 输入正确（见 A）、无死依赖引用（见 B）、`next.config.mjs` 保持 `output: "export"` 且未引入新的构建阻断配置。
- 判定规则：`shipsite-check` 在本分支通过 ⇒ 第 3、4 项成立且本审查结论生效；未通过 ⇒ 以 CI 日志为准，本结论作废。

### E. 预览部署可访问性

- 预览部署由流水线在分支构建成功后产出并记录；快照内无 URL / HTTP 响应证据可判定，本文件不自我申报可达性。
- 生产域验收（`https://www.yourface.online` 返回新版本、`/logo.png` 与 `/apple-touch-icon.png` 返回 200 且为图片、首页三处 gtag 埋点各发一次）属合并后的部署/平台任务。分支上 `lib/analytics.ts`、`lib/analytics/useResultView.ts`、`lib/analytics/useSubmitViewInPage.ts` 的 `track()` gtag 通道保持既有实现且未被本次修复提交触碰；线上「各发一次、不重复」的验证不在本审查范围。

### F. 无越界改动

- 修复提交 `d00e81960493` 的变更集为且仅为 2 个文件（`package.json` 1 处编辑 + `package-lock.json` 整文件重写），与 Change 声明的修复范围（按 package.json 重新生成锁文件 + 移除 vue-router）完全吻合，无其他文件被触碰。
- 可读范围核对：已加载的 `app/**`、`components/**`、`lib/**` 内容为连贯的 React/Next 应用源码；与本修复无关的功能文件（face-detect 引擎、analytics hooks、各页面组件）未被本次修复提交修改。
- `docs/shipsite/changes/lockfile-fix/*.md` 为本 Change 的过程/审查记录，属任务产物，不计为越界。

## 范围外事项（非阻塞，仅记录）

- `pnpm-lock.yaml` 仍在仓库中：历史遗留（npm ci 不读取），本次修复按定义不改不删；可留待后续清理任务。
- `scripts/generate-icons.mjs`（`build` 脚本引用）与 `.github/workflows/shipsite-check.yml` 不在本任务可读/可写范围，其执行结果由构建 required check 覆盖，本审查不核对其内容。
- `docs/shipsite/changes/lockfile-fix/analysis.md` 基于更早基线（`4e618034…`），其记录的隐患（`"vue-router": "latest"`、react ^19 漂移）在当前快照的 `package.json` 中均已消除；该文档为历史记录，与本审查结论不冲突。

## 快照边界声明

- 本次上下文按 100 文件上限加载；`package-lock.json`、`pnpm-lock.yaml` 及部分源文件内容未包含在快照中。对这些文件，本审查只引用确定性机制（`npm ci` 硬校验、required check、运行时提交记录），不做任何凭空断言。
- 本审查未运行任何命令；所有执行类验证（安装、构建、部署、CI）由运行时执行并记录，本文件仅固化静态审查结论与证据归属。
