# Code review: hero-local-upload 本地推理改动

- Reviewer task: task_e1f69cc58f9d4d39adb6（risk: low）
- Base commit: 5bd4e262a0913bec1091acecda214b6b1158297f
- Scope reviewed: `components/hero.tsx`, `app/page.tsx`, `lib/face-detect/**`, `app/robots.txt/route.ts`, `next.config.mjs`
- 本报告仅出具审查结论，未修改任何实现代码。

## 结论

**通过（no blocking findings）。** 允许合并；遗留一项低优先级跟进项（见「发现的问题」），不阻塞本次变更。

## 逐项确认

### 1. 无 /api/upload/init 调用

- `components/hero.tsx` 全文检索：无 `fetch`、`XMLHttpRequest`、`FormData`、`sendBeacon`，无任何对 `/api/upload/init` 或其他上传端点的引用。文件选择后直接调用 `analyzeFaceImage(file)`（`@/lib/face-detect`）。
- `lib/face-detect/**` 全目录：唯一的网络流量是 `engine.ts` 中 MediaPipe 运行时 JS/WASM 与 `.task` 模型的静态资源加载（jsDelivr CDN + Google Storage，本地 `/models` 兜底）。无任何携带图片内容的请求；`detect.ts` 显式拒绝远程 http(s) 输入，仅接受 Blob/File 或 `data:`/`blob:` 内存 URL。
- 隐私契约成立：图片只以 object URL 存在于内存，推理结束 `finally` 中 revoke；无 localStorage、无存储 SDK、无上传路径。

### 2. 本地推理路径完整

- 管线：`analyzeFaceImage` → `getSharedFaceEngine().detectLandmarks` → `computeFaceMeasurements` → `classifyFaceShape` → `getFaceRecommendations`，全部在浏览器内完成。
- UI 渲染四区块与已验证预览版一致：主判定脸型（`result.shape.faceShape`）、六类概率分布（`classifier.ts` 归一化，合计为 1；hero 按 `FACE_SHAPE_KEYS` 全量渲染）、七项面部测量（`MEASUREMENT_ROWS` 与 `FaceMeasurements` 一一对应）、发型/胡型/眼镜建议。
- 引擎细节审查通过：共享单例懒加载（首次上传才加载模型，不阻塞首屏）；`detectLandmarks` 在 WebGL 首次推理失败时降级 CPU 重试一次；`createFromOptions` 依次尝试 GPU/CPU delegate 并聚合失败详情；`load()` 用 `loadPromise` 防并发重复加载，失败后清空以允许重试。
- `"use client"` 保持；无服务端依赖引入（无 node-only API、无新增 npm 依赖、无 server action / route handler 变更）。

### 3. robots.txt 与静态导出配置不变

- `app/robots.txt/route.ts` 保持 `force-static` + 固定文案，与基线一致，本次变更未触碰该文件。
- `next.config.mjs` 保持 `output: "export"`、`images.unoptimized`、eslint/typescript 构建期容错，与基线一致；注释中已记录 MediaPipe CDN 所需的 CSP 前置条件（当前无 CSP，不阻塞）。
- `app/page.tsx` 仅含元数据与静态结构化数据，`export const dynamic = "force-static"`，符合静态导出。
- 静态导出构建结果由运行时/CI 的 `build` check 记录，见 `export-verification.md`，本报告不自报构建结果。

### 4. 类型与边界处理

- 无效图片：`detect.ts` 的 `loadImageElement` 在 `onerror` 时抛 `FaceDetectError("detection-failed")`；hero 捕获 `FaceDetectError` 显示其本地诊断文案，非 FaceDetectError 的异常走通用兜底文案，不再出现 "Upload failed"。
- 模型加载失败：`engine.ts` 所有来源失败后抛 `FaceDetectError("asset-load-failed")` 并附各来源失败详情；UI 以 red-300 文案 + "Try another photo" 按钮降级，可重试。
- 无脸图片：`extractFirstFace` 抛 `"no-face-detected"`。
- SSR 环境：`detect.ts`/`engine.ts` 双重 `typeof window` 守卫，抛 `"unsupported-environment"`。
- landmark 数量、图像尺寸非正/非有限、零尺寸面部区域：`measurements.ts` 均有显式校验并抛 `FaceDetectError`。
- 资源泄漏：hero 的预览 URL 与 detect.ts 的推理 URL 均在 reset/unmount/finally 中 revoke；`image.onload/onerror` 清空避免悬挂回调。

## 发现的问题（不阻塞）

| # | 描述 | 严重度 | 修复责任任务 |
| --- | --- | --- | --- |
| 1 | `components/hero.tsx` 的 `<input accept="image/*">` 仅是浏览器提示，非硬校验；超大或非图片文件依赖 `analyzeFaceImage` 的解码失败报错兜底，无文件大小上限提示。属体验优化，非缺陷。 | low | 建议由后续 hero 上传体验任务处理（本次无对应任务，不指派） |
| 2 | 合并上线后的生产环境真实照片上传验证（验收项 4）尚未发生，需在合并后人工在首页上传真实照片确认：无 /api/upload/init 网络请求、概率/测量/建议面板正常渲染。 | low | 合并后人工验证（见 export-verification.md「Production follow-up」） |

## 验收映射

- review.md 记录无 /api/upload/init 调用、本地推理路径与 robots 不变的确认：见上文「逐项确认」第 1、2、3 节。
- 发现的问题逐条列出并指明对应修复责任任务：见上表（本次两项均不阻塞，无阻塞缺陷）。

## 后续

required check `review` 由运行时/CI 执行并记录，本文件不自报其结果。
