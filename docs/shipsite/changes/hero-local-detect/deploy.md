# 部署记录：重试 Preview 构建并确认部署验证（hero-local-detect）

- Change：首页顶部上传组件仍调用已删除的 /api/upload/init，改为本地检测
- Task：task_3719b02643304aa6bbcf（risk: low）
- 基准提交：fd2f61232e3c9d1322a186198ac29ad8517c5f7e

## 背景

上一轮 Preview 部署在上传阶段失败（平台侧问题，改动与已完成的任务均保留）。本次重试由平台重新触发构建与 Preview 上传。

## 构建前置核对（来自仓库快照）

- 构建入口：`package.json` 的 `build` 脚本为 `next build`。
- `next.config.mjs`：`eslint.ignoreDuringBuilds: true`、`typescript.ignoreBuildErrors: true`、`images.unoptimized: true`；未配置任何需要 Supabase/COS 环境变量的服务端集成，构建不依赖这些密钥。
- CI 入口：`.github/workflows/shipsite-check.yml` 的 `check` job（shipsite-link 1.8.61，`--ci-check`，15 分钟超时）。

## 构建结果（由运行时 / CI 填写）

- 状态：待运行时执行并回填（本文件不自行报告 check 结果）。
- 无 Supabase / COS 环境变量下的 `next build`：由 CI 构建检查确认。

## Preview 部署状态（由平台回填）

- 状态：重试上传中，等待平台报告 ready URL。
- Ready URL：待回填。

## 部署后验证（引用 verification.md 待运行时复验项）

- 正式站 hero 上传照片后显示脸型概率、测量与建议，无「Upload failed」。
- Network 面板确认无 `/api/upload/init` 请求、无 Supabase / 对象存储域名上传请求（仅 MediaPipe 模型资源加载）。
- 控制台无新增错误。
