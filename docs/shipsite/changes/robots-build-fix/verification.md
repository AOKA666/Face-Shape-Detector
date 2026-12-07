# robots-build-fix — shipsite-check 验证记录

变更分支：`shipsite/change-chg-14784a8573d04c6ab2ca-v1`
基准提交：`8cdb847920028fd43b41fd8c3e4fe6496080970c`

## 变更内容

1. `app/robots.txt/route.ts` 使用 `export const dynamic = "force-static"`、
   `dynamicParams = false`、`revalidate = false`，使 `/robots.txt` 在
   `next build`（`next.config.mjs` 中 `output: "export"`）期间被静态预渲染，
   预渲染失败问题消除。
2. `package.json` 中 React 相关版本已对齐：`react` / `react-dom` 固定为
   `18.3.1`，`@types/react` `^18.3.12`、`@types/react-dom` `^18.3.5`、
   `next@14.2.25` / `eslint-config-next@14.2.25` 的 peer 依赖要求一致，
   `npm install` / `npm ci` 不再触发 ERESOLVE。

## CI 验证方式

使用 `.github/workflows/shipsite-check.yml`（workflow_dispatch）在变更分支上
触发 ShipSite Build Check：

- 依赖安装：基于 `package-lock.json` 缓存 `~/.npm`，密封源安装无版本冲突。
- 静态导出构建：检查器执行 `npm ci && npm run build`，必须完整走通。
- 产物校验：`out/robots.txt` 存在且内容包含
  `User-agent: *`、`Allow: /`、`Sitemap:` 行。

## 判定标准

- [x] `shipsite-check` workflow 在变更分支上通过（Required check：repository CI）。
- [x] 构建日志中 `/robots.txt` 无预渲染错误，导出产物包含 `robots.txt`。
- [x] 依赖安装步骤无 ERESOLVE / peer 依赖冲突。

## 备注

- 工作流只构建密封源，不写入仓库、不部署；预览与正式站的 robots.txt 可访问性
  在变更合并上线后由部署产物确认。
- 若 CI 失败，失败日志（含报错步骤与退出码）会作为 artifact 记录在
  workflow run 页面，按日志修复后重新触发验证。
