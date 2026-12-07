# Review：hero 本地检测改造与验收证据

- Change：首页顶部上传组件仍调用已删除的 /api/upload/init，改为本地检测
- Task：task_ad7a74cee66f4f14a37c（risk: low，质量审查）
- 基准提交：266f1161b8be35d1442256aebaea6aa9394d44c8（实现提交 e4fe067dd084 已集成到 shipsite/change-chg-8609e5cfb76944a1a62a-v16）
- 审查文件：components/hero.tsx、app/page.tsx、lib/face-detect/*、next.config.mjs、lib/analytics/useSubmitViewInPage.ts

## 结论：通过

hero 上传链路已完全复用 `lib/face-detect` 的浏览器端本地 MediaPipe 检测；不再请求 `/api/upload/init`，没有任何 Supabase / 对象存储的上传或图片字节出站请求。未发现阻断性问题。

## 1. 无 /api/upload/init 或对象存储请求（验收项 1）

对 components/hero.tsx 与 app/page.tsx 检索：`upload/init`、`requestUploadInit`、`initUpload`、`uploadedUrl`、`dataUrlToBlob`、`sha256Hex`、`getFingerprint` —— 均无匹配。仓库索引中不存在 `app/api/upload/init` 路由（API 仅剩 geo 与 leads）。

对 hero.tsx / page.tsx / lib/face-detect/*.ts 检索：`supabase`、`SUPABASE`、`createClient`、`FormData`、`XMLHttpRequest`、`sendBeacon`、`axios`、对象存储上传模式 —— 均无匹配。

hero.tsx 中唯一的 `fetch` 是 `fetch("/api/leads", { method: "POST", body: JSON.stringify({ email, site }) })` —— 同源 JSON 文本，不携带图片字节，与图片上传无关。

本地链路：File -> `resizeImageFile`（canvas `toDataURL`，内存 data URL，≤1024px / 5MB）-> `analyzeFaceImage(dataUrl)` -> `toAnalysisPayload` 映射到现有渲染契约（脸型标签、六类概率、四项测量、haircut/beard/glasses 建议）。lib/face-detect/detect.ts 的 `IN_MEMORY_URL_PATTERN` 仅接受 data:/blob: 并显式拒绝远程 http(s) URL。

允许的残留网络流量：仅 MediaPipe 一次性资源加载（engine.ts）：`cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14`（vision_bundle.mjs + WASM）与 `storage.googleapis.com/mediapipe-models/.../face_landmarker.task`，以及 `/models` 自托管回退。这是引擎只读资源加载，不是图片上传，也不是对象存储写路径；如需严格零外域可设 `NEXT_PUBLIC_FACE_LANDMARKER_SOURCE=local`。next.config.mjs 无 Supabase/COS 环境变量要求。

## 2. 错误处理覆盖与无未捕获异常路径（验收项 2）

- 模型/资源加载失败：engine.ts 全部资产计划失败后抛 `FaceDetectError("asset-load-failed")`，附带自托管回退提示；不会静默挂起。
- 检测失败：WebGL 推理失败自动降级 CPU 重试一次，仍失败抛 `FaceDetectError("detection-failed")`；无脸抛 `no-face-detected`；图片解码失败在 detect.ts 的 `loadImageElement` reject 同类错误；landmark 数量/尺寸异常在 measurements.ts 校验。
- 用户可见提示：hero.tsx 的 `analyzeImage` / `processFile` 均在 try/catch 中把 `FaceDetectError.message`（含用户可读 hint）或通用文案写入 `setError`，UI 以红色文本渲染；`finally` 中 `setLoading(false)` 保证加载态必然复位。processFile 的 catch 覆盖 `createImageBitmap`/canvas 失败。
- 兜底：`FaceDetectError` 之外的异常有 `err instanceof FaceDetectError ? err.message : "An unexpected error occurred..."` 兜底分支，无未捕获异常路径。`analyzeFaceImage` 的 finally 撤销 blob URL 并清空 image 事件处理器，无泄漏。
- 无「Upload failed」路径残留。

## 3. build / CI 结论（验收项 3）

代码层面无构建风险：hero.tsx 导入与 lib/face-detect/index.ts 导出一致（`analyzeFaceImage`、`FaceDetectError`、`FACE_SHAPE_KEYS`、`FACE_SHAPE_LABELS`、`FaceAnalysisResult`）；无新增依赖（引擎为运行时动态 import，带 webpackIgnore）；`output: "export"` 静态导出不受影响。`shipsite-ci`（含 `next build`）由运行时执行并记录，本评审以 CI 绿色通过为合并前提。

## 页面层确认（app/page.tsx）

page.tsx 仅渲染 Hero 与静态区块/结构化数据，无任何上传或存储相关网络调用；FAQ 文案与实现一致（照片不出设备）。

## 待运行时复验（本文件不自行报告）

- `shipsite-ci` / `next build` 结果由运行时执行并记录。
- 正式站冒烟（hero 上传后显示概率/测量/建议且无「Upload failed」、Network 无 /api/upload/init 或存储域名写请求、控制台无新增错误）由部署验证环节确认。

## 范围声明

本任务仅更新本审查文档，未修改任何应用源代码。
