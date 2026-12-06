# 验证说明：首页 hero 本地检测改造（hero-local-detect）静态审查

- Change：首页顶部上传组件仍调用已删除的 /api/upload/init，改为本地检测
- Task：task_de30c5bbd49447018fa0（risk: low，只读审查，review 检查）
- 审查基线：集成提交 e6c593a65d69（实现补丁 a58a5ca00671 之后的 components/hero.tsx）

## 结论：通过

静态审查确认 hero 上传链路已完全复用 `lib/face-detect` 的浏览器端本地检测，不再请求 `/api/upload/init`，没有任何 Supabase / 对象存储域名的上传请求；上传与分析全流程在浏览器本地完成。

## 请求面审查证据

1. **无 /api/upload/init**：全文检索 `upload/init`、`requestUploadInit`、`dataUrlToBlob`、`sha256Hex`、`getFingerprint`、`uploadedUrl`，components/hero.tsx 均无匹配——旧远端上传辅助函数与状态已全部移除。
2. **无对象存储 / Supabase 请求**：检索 `supabase`、`storage.googleapis.com`（除 MediaPipe 模型资源外）、`FormData`、`XMLHttpRequest`、`sendBeacon`、`axios`、`PUT` 上传等模式，hero.tsx 无匹配。hero.tsx 中唯一的 `fetch` 是 `POST /api/leads`（同源 JSON，仅携带 email/site 文本），与图片上传无关，不携带任何图片字节。
3. **图片字节不出站**：上传链路为 File -> `resizeImageFile`（canvas -> `toDataURL` 内存 data URL，上限 1024px / 5MB）-> `analyzeFaceImage(dataUrl)`。`lib/face-detect/detect.ts` 的 `IN_MEMORY_URL_PATTERN` 仅接受 data:/blob: 输入并显式拒绝远程 http(s) URL，`detect`/`engine` 源码层面无携带图片的网络调用（符合 lib/face-detect/README.md 的隐私不变量）。
4. **允许的残留网络流量**：仅 MediaPipe 一次性资源加载——`cdn.jsdelivr.net`（vision_bundle.mjs 与 WASM）与 `storage.googleapis.com/mediapipe-models/.../face_landmarker.task`，以及 `/models` 自托管回退（engine.ts 的 resolveAssetPlans）。这是与已上线 local-inference 改造一致的引擎只读资源加载，不是图片上传也不是对象存储写路径；如需严格零外域请求，可设 `NEXT_PUBLIC_FACE_LANDMARKER_SOURCE=local` 并自托管模型。

## 检测流程与正确性

- 导入面正确：hero.tsx 从 `@/lib/face-detect` 导入 `analyzeFaceImage`、`FaceDetectError`、`FACE_SHAPE_KEYS`、`FACE_SHAPE_LABELS`、`FaceAnalysisResult`，与 lib/face-detect/index.ts 导出一致。
- 渲染契约：`toAnalysisPayload` 将 `FaceAnalysisResult` 映射到现有 `AnalysisPayload`：脸型标签、六类概率（键与 probabilityKeyOrder 的 Oval/Round/Square/Heart/Diamond/Oblong 一一对应，ProbabilityBars 全量渲染）、四项测量（Length/width、Forehead、Cheekbones、Jaw）、haircut/beard/glasses 建议；分析 ID 由本地 `generateAnalysisId()` 生成，analytics 钩子（useResultView / useSubmitViewInPage）契约不变。
- 错误分支完整：检测失败走 `FaceDetectError` 用户可读消息（含 asset-load-failed / detection-failed / no-face-detected 提示语）；文件超限、解码/处理失败走通用错误消息并复位 loading；无「Upload failed」路径残留。
- 加载态与缓存：`loading` 驱动扫描动画与 hourglass 占位；`analysisCache` 按 data URL 缓存命中直接返回，`force` 重跑先失效缓存；`clearImage` 完整复位状态与 file input。
- 隐私文案一致：结果 summary 写明「Analyzed locally in your browser — the photo was never uploaded」，FAQ（app/page.tsx）亦声明照片不出设备。

## 待运行时/部署复验（本文件不自行报告）

- `build` 与 CI 检查由运行时执行并记录。
- 正式站冒烟：hero 上传照片后显示脸型概率、测量与建议且无「Upload failed」；DevTools Network 面板确认无 `/api/upload/init` 请求、无对象存储上传请求；控制台除 MediaPipe 资源加载外无新增错误。
