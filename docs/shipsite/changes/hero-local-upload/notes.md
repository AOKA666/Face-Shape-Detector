# Hero 本地上传改造说明（hero-local-upload）

- Change：首页照片上传改本地检测（基于干净主线重建）
- Task：task_7cd7dbfa582247ebb4e8（risk: medium）
- 基线提交：fc726bfd60bbb828a672b5c6287f187dd6177785

## 改动内容

1. `components/hero.tsx`：移除对 `@/components/face-detector-cta` 中 `FaceDetector` 的引用（该路径此前走已删除的 `/api/upload/init` 并渲染 "Upload failed" 错误分支）。组件内直接实现文件选择，调用 `lib/face-detect` 的 `analyzeFaceImage`：共享引擎懒加载（首次上传才加载 MediaPipe CDN 的 WASM/模型静态资源），浏览器内完成 landmark → measurements → classifier → recommendations 全流程。
2. 结果面板与已验证预览版一致的四区块：主判定脸型、六类概率分布（合计 100%）、面部测量、发型/胡型/眼镜建议。
3. 预览图使用内存 object URL，重置/卸载时 revoke；无 localStorage/网络上传；错误只显示 `FaceDetectError` 的本地诊断文案，无 "Upload failed" 路径。
4. `app/page.tsx`、`app/robots.txt/route.ts`、`next.config.mjs`、sitemap 与导出配置均未改动。

## 验收映射

- 无任何后端上传端点请求：组件内零 fetch/XHR，仅 lib/face-detect 的 MediaPipe CDN 静态资源加载。
- 本地概率/测量/建议渲染：`result.probabilities` / `result.measurements` / `result.recommendations`。
- 客户端组件保持 `"use client"`，模型懒加载不阻塞首屏。

## 运行时验证（由运行时/CI 执行，不自报）

- required check `build`（next build 静态导出）。
- 生产上传真实照片验证：网络面板无 /api/upload/init，页面出现概率/测量/建议面板。
