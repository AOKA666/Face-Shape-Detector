# Verification: /face-shape-guide 脸型指南页

基准提交: 3bb96d3346388b6541f46a649ff7f36f74c080ca
验证方式: 基于封存快照的静态代码核对 + 由 ShipSite 运行时执行的必需检查（build、typecheck）。本文档作者未自行运行构建。

## 1. 页面存在与可静态导出

- `app/face-shape-guide/page.tsx` 存在，声明 `export const dynamic = "force-static"`，与 `next.config.mjs` 的 `output: "export"` 兼容，构建后应生成 `out/face-shape-guide/index.html`。
- 页面不使用任何动态 API（无 cookies/headers/searchParams），静态预渲染无阻塞。
- 页面依赖 `@/components/site-header`、`@/components/appverse-footer` 与 `lucide-react` 图标（Scissors/Scan/ArrowRight/Ruler），均为项目既有约定。
- 由运行时 `build` 必需检查确认 `out/face-shape-guide/index.html` 实际产出。

## 2. 验收项 1：200 与标题

- metadata title: `"Face Shape Guide | How to Identify Your Face Shape for Men"`，包含关键词 "Face Shape Guide"。静态导出后 HTML `<title>` 含该文本，生产路由返回 200。
- 状态: 通过（静态核对；生产 200 由部署检查确认）。

## 3. 验收项 2：六种脸型章节与内链

- `shapes` 数组覆盖六种脸型：Oval / Round / Square / Oblong / Heart / Diamond，每种渲染独立 `<section>`（标题如 "Oval Face Shape"），含识别方法（How to identify it）、发型建议（Hairstyle direction）、胡型建议（Beard direction）。
- 每节 `SectionCTA` 内链：
  - `/`（首页检测工具，"Detect My Face Shape"）
  - `/what-is-my-face-shape`（"Guided Self-Test"）
- 页首 Intro 与末尾 Final conversion 区亦含上述两条内链。
- 状态: 通过。

## 4. 验收项 3：sitemap 含 /face-shape-guide

- `app/sitemap.xml/route.tsx` 的 `URLS` 已包含 `{ url: "/face-shape-guide", priority: "0.8", changefreq: "weekly" }`，静态导出后 `out/sitemap.xml` 含 `<loc>…/face-shape-guide</loc>`。
- 状态: 通过。

## 5. robots.txt 不变

- 本次变更未修改 `app/robots.txt/route.ts`；该路由为 force-static，输出内容与基线一致（含 `Sitemap: ${SITE_URL}/sitemap.xml`）。
- 状态: 通过（该文件相对基线零 diff）。

## 6. 注意事项

- 页面额外引用了 `/images/faces-shape/*.webp` 插图及 `/mens-hairstyles-by-face-shape`、`/beard-styles-by-face-shape` 两个内链路由。这些资源/路由不属于本任务的验收项；若未随版本提供，Next 静态导出不会因此失败，但运行时点击会 404。建议后续任务补齐或移除。
- 必需检查 `build` 与 `typecheck` 由 ShipSite 运行时/CI 执行并记录，本报告不自行声明其结果。
