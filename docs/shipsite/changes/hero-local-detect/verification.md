# 验证说明：首页 hero 上传改为本地 MediaPipe 检测（hero-local-detect）

- Change：首页顶部上传组件仍调用已删除的 /api/upload/init，改为本地检测
- Task：task_3f18451483054faab7aa（risk: low）

## 变更内容

- components/hero.tsx：移除 `/api/upload/init`、对象存储 PUT、`/api/face-analysis` 全部网络调用与相关辅助函数（dataUrlToBlob / requestUploadInit / sha256Hex / getFingerprint / uploadedUrl 状态）。
- 上传流程改为：文件 -> resize 为内存 data URL -> `analyzeFaceImage(dataUrl)`（lib/face-detect，浏览器端 MediaPipe Face Landmarker）-> 映射为现有 `AnalysisPayload` 渲染契约（脸型、六类概率、四项面部测量、发型/胡型/眼镜建议）。
- 错误处理使用 `FaceDetectError`（lib/face-detect/errors.ts）的用户可读消息；无网络上传路径，图片字节不出站。
- 唯一网络流量为 MediaPipe 运行时/模型资源（jsDelivr CDN 与 storage.googleapis.com 的 face_landmarker.task，或 /models 回退），与 local-inference 改造一致。

## 验收对应

1. hero 上传后显示脸型概率、测量与建议 —— 由现有 Shape/Score/Detail Tab UI 渲染本地结果，无「Upload failed」。
2. 页面无 /api/upload/init、无 Supabase/对象存储域名请求 —— 源码层面已删除对应字符串与 fetch；`grep -RIn 'upload/init' components/hero.tsx` 预期无输出。
3. 构建 `build` 由运行时/CI 执行并记录；控制台无新增错误（MediaPipe CDN 资源加载除外）待部署后按 docs/shipsite/changes/local-inference/verification.md §3.1–§3.3 的步骤复验，本文件不自行报告。
