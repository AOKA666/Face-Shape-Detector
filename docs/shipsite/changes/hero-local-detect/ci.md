# hero-local-detect 集成检查与构建确认

基准提交：f7c1d8d1182ea5bccbe4a2016b589c3519e45819（集成分支 shipsite/change-chg-8609e5cfb76944a1a62a-v14，集成提交 e6c593a65d69）

## 配置审查（本地快照核对）

- `.github/workflows/shipsite-check.yml`：`check` job 由 `workflow_dispatch` 触发，使用 shipsite-link 1.8.61 执行 `--ci-check`；权限为 `contents: read` + `id-token: write`，超时 15 分钟，符合引擎 16 分钟门禁窗口；npm 缓存键基于 lockfile 哈希；无阻断性问题。
- `package.json`：`build` 脚本为 `next build`，即 CI 的构建检查入口。
- `next.config.mjs`：`eslint.ignoreDuringBuilds` 与 `typescript.ignoreBuildErrors` 均为 true，`images.unoptimized` 为 true；无 CSP/自定义请求头配置，本地 CDN 模型资源可加载；未要求 Supabase/COS 环境变量，不会因缺少密钥导致构建失败。

## 结论

未发现可导致 `shipsite-check` 或 `next build` 失败的配置或依赖问题。本任务不做代码改动；实际 CI 运行与构建由 ShipSite 运行时触发并记录结论，若失败将依据其输出的具体错误另行报告。
