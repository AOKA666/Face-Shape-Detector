# robots.txt 静态导出验证

## 背景

`app/robots.txt/route.ts`（动态 Route Handler）在 `output: 'export'` 的静态导出模式下无法被预渲染，导致 `next build` 失败。修复方案是以静态 `public/robots.txt` 替换动态路由，使构建能通过，并解锁被阻塞的首页本地检测改动（chg_8609e5cfb76944a1a62a）与统计改动。

## 验证环境

- 基准提交：a89e6bef9a73c00d0efdb6669d943dd2d068bf3f（静态 robots 改动已合入）
- 命令：`pnpm install && pnpm build`（即 `next build`，需在 `next.config.mjs` 中启用 `output: 'export'` 场景）

## 验证步骤与预期

1. `next build` 成功完成，日志中不再出现 `app/robots.txt` 预渲染错误（此前失败形如 "Route ... used ... which is unsupported in static export" 或 "Export encountered errors on following paths: /robots.txt"）。
2. 构建产物（`out/robots.txt`）为静态文件，内容与 `public/robots.txt` 一致：

```
User-agent: *
Allow: /

Disallow: /api/
Disallow: /admin/
Disallow: /private/

Sitemap: https://www.yourface.online/sitemap.xml
```

3. 线上 `https://www.yourface.online/robots.txt` 返回相同内容，且含 `Sitemap: https://www.yourface.online/sitemap.xml`。

## 结果记录

> 注意：本验证文件由质量 Agent 在生成阶段写入，实际构建由确定性运行时 / CI 在补丁提交后执行并记录（shipsite-check）。下表在运行时回填后即为最终证据。

| 项目 | 状态 |
| --- | --- |
| 已删除 `app/robots.txt/route.ts` 动态路由，保留静态 `public/robots.txt` | 已完成（本次改动） |
| `next build`（output: 'export'）通过 | 待运行时确认（需 next.config.mjs 设置 output: 'export'，见 notes） |
| 日志中无 robots.txt 预渲染错误 | 待运行时确认 |
| 产物含静态 robots.txt（Allow: / 与 Sitemap 指向 sitemap.xml） | 待运行时确认 |
| `https://www.yourface.online/robots.txt` 内容一致 | 待运行时确认 |

## 后续

验证通过后，chg_8609e5cfb76944a1a62a（首页上传改本地检测）与统计改动可重新执行并上线。
