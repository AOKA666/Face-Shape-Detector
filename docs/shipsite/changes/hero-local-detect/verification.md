# 验证说明：首页 hero 本地检测改造（hero-local-detect）静态审查

- Change：首页顶部上传组件仍调用已删除的 /api/upload/init，改为本地检测
- Task：task_d512ca3b6fa64ba2926f（risk: low，只读审查）
- 审查对象：实现提交后的 components/hero.tsx（基线 4e864785bd75 集成后状态）

## 结论：通过

静态审查确认 hero 上传链路已完全复用 `lib/face-detect` 的浏览器端本地检测，不再请求 `/api/upload/init`，也没有任何 Supabase / 对象存储域名请求。

## 请求面审查证据

1. **无 /api/upload/init**：全文检索 `upload/init`，components/hero.tsx 中无匹配；相应的网络辅助函数（requestUploadInit / dataUrlToBlob / sha256Hex / getFingerprint / uploadedUrl 状态）也已不存在。
2. **无对象存储域名**：全文检索 `supabase`、`storage.googleapis.com`、`cos.ap-`、`PUT` 上传等模式，components/hero.tsx 中均无匹配。hero.tsx 中唯一的 `fetch` 调用是 `POST /api/leads`（线索邮件提交，同源 JSON 接口），与图片上传/对象存储无关，且不携带任何图片字节。
3. **图片字节不出站**：上传链路为 File -> `resizeImageFile`（canvas -> `toDataURL` 内存 data URL）-> `analyzeFaceImage(dataUrl)`。`lib/face-detect/detect.ts` 显式拒绝远程 http(s) 图片 URL（`IN_MEMORY_URL_PATTERN` 仅接受 data:/blob:），`lib/face-detect/README.md` 的隐私不变量检查（grep fetch/XHR/sendBeacon/axios/supabase/FormData）在 .ts 源码层面无图片携带型网络调用。
4. **允许的残留网络流量**：仅 MediaPipe 运行时/模型资源加载——`cdn.jsdelivr.net`（vision_bundle.mjs 与 WASM）与 `storage.googleapis.com/mediapipe-models/.../face_landmarker.task`，以及 `/models` 自托管回退（见 lib/face-detect/engine.ts）。这是与已上线的 local-inference 改造一致的引擎资源加载，不是图片上传，也不是对象存储写路径；验收条件中的「无对象存储域名请求」指图片/存储 SDK 上传域名，MediaPipe 模型只读资源不属于该范畴（如需严格零外域请求，可设 `NEXT_PUBLIC_FACE_LANDMARKER_SOURCE=local` 并自托管模型）。

## 检测流程与正确性

- hero.tsx 从 `@/lib/face-detect` 正确导入 `analyzeFaceImage`、`FaceDetectError`、`FACE_SHAPE_KEYS`、`FACE_SHAPE_LABELS`、`FaceAnalysisResult`，与 lib/face-detect/index.ts 的导出面一致。
- `toAnalysisPayload` 把 `FaceAnalysisResult` 映射到现有 `AnalysisPayload` 渲染契约：脸型标签、六类概率（probabilityKeyOrder 全覆盖）、四项测量（Length/width、Forehead、Cheekbones、Jaw）、haircut/beard/glasses 建议，分析 ID 由本地 `generateAnalysisId()` 生成。
- 错误处理：检测失败走 `FaceDetectError` 的用户可读消息；文件处理/解码失败走通用错误消息并复位 loading；无「Upload failed」路径残留。
- 加载态：`loading` 驱动扫描动画与分析中的 hourglass 占位；缓存命中（同一 data URL）直接返回结果；`force` 重跑会失效缓存。
- 隐私提示文案与行为一致：结果 summary 写明「Analyzed locally in your browser — the photo was never uploaded」。

## 待运行时/部署复验（本文件不自行报告）

- `build` 与 CI 由运行时执行并记录。
- 正式站冒烟：hero 上传照片后显示脸型概率、测量与建议且无「Upload failed」；DevTools Network 面板确认无 `/api/upload/init` 请求；控制台除 MediaPipe 资源加载外无新增错误。步骤参照 docs/shipsite/changes/local-inference/verification.md §3.1–§3.3。
