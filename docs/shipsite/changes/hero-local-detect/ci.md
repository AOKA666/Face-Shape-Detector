# hero-local-detect 集成检查与构建确认

基准提交：407c14c319ee2e29558b96893d93d24a1cbfef0a（集成分支 shipsite/change-chg-8609e5cfb76944a1a62a-v16）

更新说明：实现提交 e4fe067dd084 与评审提交 41f6c60caae5 已先后集成到 v16；本文件在最新基线上复核 CI 配置，并等待运行时执行 `shipsite-ci` 后回填结论。

## 配置审查（本地快照核对）

- `.github/workflows/shipsite-check.yml`：`check` job 由 `workflow_dispatch` 触发，使用 shipsite-link 1.8.61 执行 `--ci-check`；权限为 `contents: read` + `id-token: write`，超时 15 分钟，符合引擎 16 分钟门禁窗口；npm 缓存键基于 lockfile 哈希；无阻断性问题。
- `package.json`：`build` 脚本为 `next build`，即 CI 的构建检查入口。
- `next.config.mjs`：`eslint.ignoreDuringBuilds` 与 `typescript.ignoreBuildErrors` 均为 true，`images.unoptimized` 为 true；无 CSP/自定义请求头配置，本地 CDN 模型资源可加载；未要求 Supabase/COS 环境变量，不会因缺少密钥导致构建失败。

## 结论

未发现可导致 `shipsite-check` 或 `next build` 失败的配置或依赖问题。基线更新（v16：本地检测实现 + 评审文档）仅涉及 components/hero.tsx 与 docs 文档，无新增依赖、无构建配置变化。本任务不做代码改动；`shipsite-ci` 的实际运行由 ShipSite 运行时触发并记录结论（本文件不自行报告通过），若失败将依据其输出的具体错误另行报告。

## shipsite-ci 运行记录（由运行时回填）

- 状态：待运行时执行并回填（含 next build 静态导出检查）。
