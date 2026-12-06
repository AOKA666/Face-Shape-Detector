# 实现说明：首页 hero 上传改用本地 MediaPipe 检测

- Task：task_3d2e7fde5aff4c23b182（risk: low）
- 基线提交：d0fe1dc4c942a500bd48627957b9f0ce8f528fd9
- 改动文件：components/hero.tsx（唯一代码改动）

## 改动内容

1. 移除 `requestUploadInit` / `/api/upload/init` 调用、对象存储 PUT 上传、`sha256Hex`、`getFingerprint`、`dataUrlToBlob` 等上传链路辅助函数，以及 `uploadedUrl` 状态。
2. `analyzeImage` 不再 POST `/api/face-analysis`，改为调用 `analyzeFaceImage(image)`（lib/face-detect，输入为内存中的 data URL，照片字节不出站）。
3. 新增 `toAnalysisPayload` / `formatMeasurements`，把 `FaceAnalysisResult` 映射为现有结果面板契约（`shape.faceShape`、六类概率、四项面部测量、发型/胡型/眼镜建议）。
4. `processFile` 压缩图片后直接进入本地检测；分析缓存（analysisCache）与结果埋点（useResultView / useSubmitViewInPage）保留不变。

## 验收对应

- hero 中不再出现 `/api/upload/init`、Supabase 或对象存储域名引用（本地 grep 可复核）。
- 上传后调用 lib/face-detect 本地流程并渲染脸型概率、测量与建议。
- 分析全流程在浏览器内完成；唯一外部网络流量为首次检测时 MediaPipe 运行时/模型静态资源（见 lib/face-detect/engine.ts 与 local-inference/verification.md §3.3 约定），无任何携带图片内容的请求。
- `next build` / `next lint` 由运行时/CI 执行并记录，本文件不自行报告结果。
