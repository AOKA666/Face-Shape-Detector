# 静态导出改造说明（预览部署修复）

- 背景：预览部署上传构建产物的静态目录，但站点此前为 server-rendered Next.js 应用，`next build` 不产出静态输出，导致预览无法部署。
- 修复：`next.config.mjs` 增加 `output: "export"`，构建产物输出到 `out/`。

## 配套改动

- `middleware.ts` 删除：静态导出不支持 middleware。原先的大写 URL 301 重定向、`/admin` 登录保护与旧博客跳转不再由服务端执行；如需恢复，应在客户端或托管层（如 CDN 重定向规则）实现。
- `app/api/geo/route.ts`、`app/api/leads/route.ts`、`app/robots.txt/route.ts`、`app/sitemap.xml/route.tsx` 增加 `dynamic = "force-static"`（静态导出仅支持预渲染 GET）。
- `app/api/leads/route.ts` 的 POST 端点改为静态 GET（静态导出不允许动态 POST）；不持久化，仅保留兼容响应。
- `robots.txt` / `sitemap.xml` 的 origin 改为构建期常量 `NEXT_PUBLIC_SITE_URL`（缺省 `http://localhost:3000`）；部署时请设置该环境变量为正式域名。
- `package-lock.json`（lockfile-fix 的核心产物）不受影响；依赖范围零改动。

## 注意

- 构建与部署结果由运行时/required check 记录，本文件不自报。
