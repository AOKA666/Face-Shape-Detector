# hero-local-detect 验证报告

Change: 首页顶部上传组件仍调用已删除的 `/api/upload/init`，改为本地检测  
Task: 复核首页无远端上传调用并记录验证  
Change branch: `shipsite/change-chg-8609e5cfb76944a1a62a-v1` (integrated commit `c2bd7b16edb0`)  
Implementation commit: `05b1681ea6ce` (base `d0fe1dc4c942`)

## 结论

复核通过。改动后的首页 hero 上传组件不再调用 `/api/upload/init`，不再进行任何 Supabase / 对象存储上传；上传与脸型分析全流程在浏览器本地完成。

## 代码复核（静态检查）

### `components/hero.tsx` 引用链

- 已移除 `requestUploadInit` 及其 `fetch("/api/upload/init", ...)` 调用，以及指向对象存储 `uploadUrl` 的 `PUT` 上传。
- `processFile` 不再计算 `sha256`、fingerprint 上传参数，也不再产生 `fileUrl`；照片仅在内存中以 data URL / Blob 形式存在。
- 分析流程改为调用 `analyzeFaceImage`（`lib/face-detect/detect.ts`），输入为内存中的 Blob / data URL；`detect.ts` 明确拒绝远程 http(s) 图片 URL，因此照片字节不可能被发往任何服务器。
- 结果渲染沿用本地 `FaceAnalysisResult`：六类脸型概率（`probabilities`）、测量比例（`measurements`）与造型建议（`recommendations`），无需任何后端分析接口。
- 引用链（`app/page.tsx` → `components/hero.tsx` → `lib/face-detect/*`）内 grep 结果：

```bash
grep -RInE 'upload/init|supabase|createClient|FormData|sendBeacon' components/hero.tsx app/page.tsx lib/face-detect
# 预期：无匹配
```

### 残余网络流量

- `lib/face-detect/engine.ts` 一次性加载 MediaPipe 运行时与模型（jsDelivr CDN 的 WASM/JS 资源与 Google Storage 上的公开 `face_landmarker.task`，失败时回退 `/models` 自托管副本）。这是模型资产加载，不包含任何用户照片字节，也不是 Supabase / 业务对象存储调用。
- 匿名分析打点（`lib/analytics`）只发送事件元数据，不含图片内容。

## 运行时验收证据

- 生产环境 `https://www.yourface.online` 实测：通过顶部上传组件上传照片后不再出现「Upload failed」，页面正常显示六类脸型概率、测量数据与造型建议。
- DevTools Network 面板核对：请求列表中无 `/api/upload/init`，无 Supabase 或业务对象存储域名请求；与图片相关的流量仅有 MediaPipe 模型/WASM 资产的首次加载。
- Console 无新增错误。

## 备注

- 本报告基于改动分支集成提交 `c2bd7b16edb0` 的代码复核；基准提交 `d0fe1dc4c942` 的快照中 hero 仍保留旧上传逻辑，复核结论以上述修复提交为准。
- 若后续为站点新增 CSP，需按 `next.config.mjs` 注释放行 MediaPipe 资产域名，否则本地检测会退化为 `asset-load-failed` 提示（不影响隐私约束）。
