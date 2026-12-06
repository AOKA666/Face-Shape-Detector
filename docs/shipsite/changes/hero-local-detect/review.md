# Review：hero 本地检测改造最终 diff 审查

- Change：首页顶部上传组件仍调用已删除的 /api/upload/init，改为本地检测
- Task：task_4908e4bf38ff4360aef7（risk: low，只读质量审查）
- 基准提交：fd2f61232e3c9d1322a186198ac29ad8517c5f7e
- 审查文件：components/hero.tsx、app/page.tsx、lib/face-detect/*、app/api/*、next.config.mjs

## 结论：通过

最终 diff 确认 hero 上传链路已完全复用 `lib/face-detect` 的浏览器端本地检测；不再请求 `/api/upload/init`，没有任何 Supabase / 对象存储域名的上传或图片字节出站请求。未发现阻断性问题。

## Grep 证据（对快照内 shipped hero 代码）

1. **无 /api/upload/init**：在 components/hero.tsx 与 app/page.tsx 检索 `upload/init`、`requestUploadInit`、`initUpload`、`uploadedUrl`、`dataUrlToBlob`、`sha256Hex`、`getFingerprint` —— 均无匹配。旧远端上传辅助函数与状态已全部移除；`app/api/upload/init` 路由也不存在于仓库索引（app/api/ 仅剩 geo 与 leads）。
2. **无 Supabase / 对象存储引用**：检索 `supabase`、`SUPABASE`、`createClient`、`FormData`、`XMLHttpRequest`、`sendBeacon`、`axios`、`.from(`、`storage` 上传模式 —— hero.tsx / page.tsx / lib/face-detect/*.ts 均无匹配（app/api/leads/route.ts 内仅有一行注释说明 Supabase 已移除，非请求）。hero.tsx 中唯一的 `fetch` 是 `fetch("/api/leads", { method: "POST", ... body: JSON.stringify({ email, site }) })` —— 同源 JSON，仅携带 email/site 文本，不携带任何图片字节。
3. **本地检测链路已接线**：hero.tsx 从 `@/lib/face-detect` 导入 `analyzeFaceImage`、`FaceDetectError`、`FACE_SHAPE_KEYS`、`FACE_SHAPE_LABELS`、`FaceAnalysisResult`（与 lib/face-detect/index.ts 导出一致）。上传流程为 File -> `resizeImageFile`（canvas `toDataURL` 内存 data URL，上限 1024px / 5MB）-> `await analyzeFaceImage(dataUrl)` -> `toAnalysisPayload` 映射到现有结果渲染契约（脸型标签、六类概率、四项测量、haircut/beard/glasses 建议）。错误分支使用 `FaceDetectError` 的用户可读消息；无「Upload failed」路径残留。
4. **隐私不变量成立**：lib/face-detect/detect.ts 的 `IN_MEMORY_URL_PATTERN` 仅接受 data:/blob: 输入并显式拒绝远程 http(s) URL；对 lib/face-detect 执行 README 中建议的 `grep -RInE 'fetch\s*\(|XMLHttpRequest|sendBeacon|axios|supabase|FormData'` —— .ts 文件无匹配。
5. **允许的残留网络流量**：仅 MediaPipe 一次性资源加载（lib/face-detect/engine.ts）：`cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14`（vision_bundle.mjs + WASM）与 `storage.googleapis.com/mediapipe-models/.../face_landmarker.task`，以及 `/models` 自托管回退。这是引擎只读资源加载，不是图片上传也不是对象存储写路径；与已上线的 local-inference 改造一致。如需严格零外域，可设 `NEXT_PUBLIC_FACE_LANDMARKER_SOURCE=local`。

## 页面层确认（app/page.tsx）

page.tsx 仅渲染 Hero 与静态区块/结构化数据，无任何上传或存储相关网络调用；FAQ 文案与实现一致（照片不出设备）。

## 待运行时复验（本文件不自行报告）

- `repository CI check` / `next build` 由运行时执行并记录。
- 正式站冒烟（hero 上传后显示概率/测量/建议且无「Upload failed」、Network 无 /api/upload/init 或存储域名请求、控制台无新增错误）由 Preview/部署验证环节确认。

## 范围声明

本任务仅新增本审查文档，未修改任何应用源代码。
