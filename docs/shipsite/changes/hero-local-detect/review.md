# Hero 本地检测改造评审记录

## 评审结论

源码评审通过。首页 hero 已直接调用 `lib/face-detect` 的浏览器端检测入口，照片不经过上传 API、服务端分析接口、Supabase 或对象存储上传流程；模型加载失败、无法检测到人脸、推理失败及图片解码失败均有用户可见的错误提示。

构建与 CI 的最终结论以仓库要求的 `shipsite-ci` 检查结果为准；本记录不替代或自行声明该检查的执行结果。

## 评审范围

- `components/hero.tsx`
- `app/page.tsx`
- `lib/face-detect/**`
- `next.config.mjs`
- `lib/analytics/useSubmitViewInPage.ts`

## 检查项与证据

### 1. 旧上传接口与服务端上传路径

- `components/hero.tsx` 从 `@/lib/face-detect` 导入 `analyzeFaceImage`，文件选择处理函数直接执行 `await analyzeFaceImage(file)`。
- hero 上传处理路径中没有 `/api/upload/init` 请求，也没有 `fetch`、`XMLHttpRequest`、`sendBeacon`、`FormData`、Supabase SDK 或对象存储上传调用。
- `lib/face-detect/detect.ts` 明确拒绝远程 `http(s)` 图片 URL，仅接受内存中的 `Blob`/`File` 或 `data:`/`blob:` URL。
- 因此，照片字节没有进入任何服务端上传或分析路径。

### 2. 对象存储请求边界

- 未发现将用户照片发送到 Supabase、COS 或其他对象存储的请求代码。
- 需要明确区分模型资产与照片上传：`lib/face-detect/engine.ts` 默认从 jsDelivr 加载 MediaPipe 运行时，并从 `storage.googleapis.com` 加载官方 `face_landmarker.task` 模型；这是推理模型资产下载，不是对象存储上传，用户照片不会随该请求发送。
- 上述 MediaPipe 模型地址也记录于 `next.config.mjs` 的 CSP 兼容说明中。
- 若验收标准将“任何对象存储域名请求”都定义为禁止项，而不仅是“对象存储上传请求”，则 `storage.googleapis.com` 的模型资产请求应单独处理；当前评审不能将这一限定解读为该严格条件已经满足。

### 3. 本地分析与结果展示

- `analyzeFaceImage` 在浏览器内完成图片解码、MediaPipe landmark 检测、脸部测量、分类与建议生成。
- 成功结果在 hero 中显示主导脸型、六种脸型概率、脸部测量，以及发型、胡须和眼镜建议。
- hero 文案明确说明分析在浏览器执行且照片不会离开设备。

### 4. 模型加载失败与检测失败处理

- `lib/face-detect/engine.ts` 在模型运行时或 `.task` 文件无法加载时抛出 `FaceDetectError("asset-load-failed")`；WebGL 推理失败时会回退到 CPU，再次失败后转换为 `FaceDetectError("detection-failed")`。
- 未检测到人脸时抛出 `FaceDetectError("no-face-detected")`；图片解码失败、无效 landmark、无效图片尺寸等路径均转换为 `FaceDetectError("detection-failed")`。
- `components/hero.tsx` 的检测调用由 `try/catch` 包围。已知错误直接显示 `FaceDetectError.message`，其他异常使用 “Detection failed. Please try a clear, front-facing photo in good light.” 作为用户可见提示。
- 错误内容以 `role="alert"` 呈现，并提供 “Try another photo” 重试入口；模型加载或检测失败不会形成该分析流程中的未捕获 Promise 异常路径。

### 5. 构建与 CI

- 仓库要求的检查为 `shipsite-ci`。
- 本评审已完成源码层面的调用链、错误路径和请求边界核对；构建/CI 是否通过由治理运行时执行并记录 `shipsite-ci` 的权威结果。

## 验收结论

- 无旧 `/api/upload/init` 上传调用：通过。
- 无服务端照片上传或分析路径：通过。
- 无用户照片发往 Supabase/COS/对象存储：通过。
- hero 成功结果包含脸型概率、测量与建议：通过。
- 模型加载失败和检测失败有用户可见处理：通过。
- 严格的“页面不得请求任何对象存储域名”条件：需注意 MediaPipe 官方模型资产的 `storage.googleapis.com` 下载；其不承载用户照片。
- build/CI：等待治理运行时记录 `shipsite-ci` 结果。
