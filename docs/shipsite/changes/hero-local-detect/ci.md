# shipsite-ci 验证记录

## 检查目标

验证当前变更能够通过仓库要求的 `shipsite-ci` 检查，并产出可用于 Preview 部署的静态站点构建。

## 权威检查

- 检查名称：`shipsite-ci`
- 工作流：`.github/workflows/shipsite-check.yml`
- 工作流任务：`Build check`
- 触发方式：ShipSite 使用 `workflow_dispatch` 提供 `check_id` 与 `version_id`，由 `shipsite-link --ci-check` 构建并检查当前受检版本。
- 权威结果：当前变更对应的 CI 运行记录；本文件不自行声明检查已经通过。

## 构建配置证据

- Node.js：22
- 构建命令：`npm run build`
- 构建步骤：先生成站点图标，再执行 `next build`
- Next.js 输出模式：`output: "export"`，构建产物位于 `out/`
- TypeScript 与 ESLint：构建阶段按 `next.config.mjs` 的现有配置忽略类型和 lint 错误；受检版本仍须由 `shipsite-ci` 完成其规定的验收。

## CI 验收断言

受检版本对应的 `shipsite-ci` 结果应确认以下项目：

1. 依赖安装与 Next.js 静态导出构建成功。
2. 预览所需的 `out/` 静态产物完整生成。
3. 页面及后端相关检查没有阻止发布。
4. 检查所对应的提交或版本标识与本次 Preview 部署所用版本一致。

## 证据定位

CI 的运行链接、提交标识、检查状态和日志以当前变更对应的 `shipsite-ci` 治理运行记录为准；该运行记录是本节所要求证据的权威来源。
