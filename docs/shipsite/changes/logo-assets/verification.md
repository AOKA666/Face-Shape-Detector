# Logo 资源验证记录

Change: 为站点补齐正式 Logo 图片文件
Task: 验证 Logo 资源与页面接入 (task_f1f9661d2a464a038849)
Base commit: 457859977cfd530d7a779f8aa6f975a2f94e0c88

## 结论

**BLOCKED（未通过）** — `/logo.png` 与 `/apple-touch-icon.png` 两个图片文件在当前基线中不存在，资源可达性验证无法通过。

## 检查项

| 检查项 | 结果 | 说明 |
| --- | --- | --- |
| `/logo.png` 返回 200 且为有效图片 | ❌ 未通过 | `public/logo.png` 不在仓库文件索引中，预览环境预期 404 |
| `/apple-touch-icon.png` 返回 200 | ❌ 未通过 | `public/apple-touch-icon.png` 不在仓库文件索引中，预期 404 |
| 首页 head 含 apple-touch-icon 引用 | ✅ 通过 | `app/layout.tsx`：`metadata.icons.apple = "/apple-touch-icon.png"`，且显式 `<link rel="apple-touch-icon" href="/apple-touch-icon.png" />` |
| 首页 head 含 og:image 引用 | ✅ 通过 | `app/layout.tsx` `openGraph.images` 与 `twitter.images` 均指向 `/logo.png`（512x512，alt "YourFace Online logo"） |
| 顶栏展示 Logo 与站点名 | ✅ 接线正确 | `components/site-header.tsx` 桌面端品牌区与移动 Sheet 菜单均渲染 `<img src="/logo.png">` + "FaceDetector" 文本；`width/height={28}`、`alt="YourFace Online logo"`。注意：因文件缺失，图片实际会加载失败（broken image），无法确认渲染正常与无控制台错误 |
| 页面无控制台错误 | ⚠️ 待资源补齐后复核 | 当前缺失资源会产生网络 404 / 图片加载失败 |

## 阻塞原因

前置开发任务（新增 logo.png / apple-touch-icon.png）声称已提交图片资源，但本任务基线（457859977cfd）的 `public/` 目录下不存在 `logo.png` 与 `apple-touch-icon.png`。PNG 为二进制文件，本质量任务无法生成，需由前端任务补齐后重跑本验证。

## 恢复步骤

1. 前端任务在 `public/` 下补齐 `logo.png`（建议 512x512 PNG）与 `apple-touch-icon.png`（建议 180x180 PNG）。
2. 重跑本验证任务：在预览环境请求两个 URL 确认 200 与 image content-type。
3. 打开首页确认 head 标签、顶栏 Logo 渲染、浏览器控制台无错误，更新本文件为通过记录。
