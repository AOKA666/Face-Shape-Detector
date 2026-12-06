# 审计：照片上传与分析链路（local-inference 改造前基线）

- Change：脸型检测改为浏览器端 MediaPipe Face Landmarker 本地运行，停止上传照片到 Supabase
- Task：task_f9889a9723474f86a13a（只读发现任务，本任务未修改任何生产代码）
- 基线提交：c5005263e06dd0c29d8d77c56e8bcc358b6efad8
- 证据来源：本任务可读范围（app/page.tsx、app/api/**、lib/**、package.json、components/**）在本次快照中实际加载的 69 个文件
- 标记约定：【已验证】= 本次直接读取到源码；【推断】= 依据文件名、依赖或 Change 目标推断，后续任务执行前必须读源码确认

## 1. 结论摘要

1. 现有链路 = 服务端存储 + 服务端分析。照片出站路径有两条：(a) /api/upload/init 初始化上传（Supabase Storage，【推断】）；(b) /api/cos-upload + /api/cos-upload/confirm 的 COS 签名上传旁路（【已验证】）。最终由 /api/face-analysis（【推断】）产出结果 JSON。
2. 关键依赖冲突：app/api/leads/route.ts（邮件订阅，非照片链路）直接 import @supabase/supabase-js，是本次已加载代码中该包的唯一直接 import 点（upload/init 未加载，推测同样 import）。若只从 package.json 移除依赖而不处理 leads 路由，next build 会因模块解析失败报错（webpack 解析错误不受 next.config.mjs 中 typescript.ignoreBuildErrors: true 影响）。移除依赖的任务必须同步重写或下线 leads 路由。
3. 结果面板最小已验证契约：result.shape.faceShape（camelCase 主键，兼容 face_shape / shape 回退），面板按 analysisId 关联，埋点默认 site=yourface.online、tool=face_shape，延迟从 startAt 计算（lib/analytics/useResultView.ts）。
4. 六类脸型权威枚举【已验证，components/face-shapes-explained.tsx】：Oval / Round / Heart / Diamond / Square / Oblong（首页 metadata 文案顺序为 oval, round, square, heart, diamond, oblong）。
5. 首页 app/page.tsx【已验证】当前没有任何上传控件、fetch 或 Supabase 引用；交互入口是 FaceDetectorCTA 链接 /face-shape-detector-for-men（该页不在本任务可读范围）。隐私文案已声称 processed locally / 不存储照片，与当前服务端上传行为不一致——这正是本 Change 要修复的点；改造完成后文案即变为准确。

## 2. 链路时序（部分为推断）

```text
用户选择照片（客户端内存 File/Blob）
  (推断)   POST /api/upload/init            -> 初始化上传会话，返回 Supabase Storage 上传凭证/签名 URL
  (推断)   PUT  <Supabase 存储域名>          -> 照片字节出站到 Supabase Storage
  (已验证) POST /api/cos-upload              -> 返回 COS 预签名 PUT URL（600s）——第二条照片出站路径
  (已验证) POST /api/cos-upload/confirm      -> 将 COS 对象 ACL 置为 public-read
  (推断)   POST /api/face-analysis           -> 携带图片引用，返回脸型分析 JSON
  结果面板渲染：脸型 / 概率分布 / 面部测量 / 造型建议
    lib/analytics/useSubmitViewInPage.ts -> submit_view（CTA 可见 >=50% 持续 800ms）
    lib/analytics/useResultView.ts       -> result_view（结果渲染后，含 latency_ms）
```

改造目标（供后续任务引用）：删除上述照片相关网络步骤（upload/init、cos-upload、cos-upload/confirm、face-analysis 及存储 PUT），分析全部改为浏览器端 MediaPipe Face Landmarker（WASM，CPU/WebGL）本地推理；图片仅以 Blob/dataURL 存在于内存，全程零上传、零服务端副本。

## 3. 逐文件契约

### 3.1 app/page.tsx 【已验证】
- `export const dynamic = force-static`；纯静态 SEO 首页。
- Section 顺序：SiteHeader / Hero / HowToUse / WhyChooseUs / FaceShapesExplained / FaceDetectorCTA / LearnMore / StylingByUseCase / FAQSection / AppverseFooter。
- FaceDetectorCTA props：title / description / ctaText / href；href=/face-shape-detector-for-men。components/face-detector-cta.tsx 仅渲染 Link，无上传逻辑。
- FAQ JSON-LD：Does the tool store my uploaded photo? -> No. Your photos are not stored after analysis.
- metadata 与 openGraph 声明六类脸型：oval, round, square, heart, diamond, oblong。

### 3.2 app/api/upload/init/route.ts 【推断：文件在仓库索引中，但本次快照未加载其内容】
- 角色：POST 上传初始化，返回 Supabase Storage 上传凭证（Change 验收第 1 条明确改造后网络面板不得再出现 /api/upload/init 与 Supabase 存储域名）。
- 预期环境变量：SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY（或 SUPABASE_ANON_KEY），与 leads 路由同一初始化模式；可能另有 bucket 变量（如 SUPABASE_BUCKET / SUPABASE_STORAGE_BUCKET）。
- 待确认：请求/响应体字段、bucket 变量名、runtime 声明、错误文案。后续删除任务必须先读取该文件。

### 3.3 app/api/cos-upload/route.ts 【已验证】
- `export const runtime = nodejs`；模块级单例 cosClient（首次调用时 require(cos-nodejs-sdk-v5) 构造）。
- POST 入参：`{ contentType?, extension? }`。
- 出参：`{ uploadUrl, fileUrl, key, headers: { Content-Type: contentType } }`。
- uploadUrl：`cos.getObjectUrl({ Sign: true, Method: PUT, Expires: 600 })` 预签名 PUT；fileUrl：`https://<COS_BUCKET>.cos.<COS_REGION>.myqcloud.com/<key>`。
- key 规则：`uploads/<Date.now()>-<Math.random hex>.<ext>`。
- 缺配置返回 500：COS configuration is missing. Please set COS_SECRET_ID, COS_SECRET_KEY, COS_REGION, COS_BUCKET.
- 环境变量：COS_SECRET_ID、COS_SECRET_KEY、COS_REGION、COS_BUCKET。

### 3.4 app/api/cos-upload/confirm/route.ts 【已验证】
- runtime = nodejs；POST 入参 `{ key }`；调用 `cos.putObjectAcl({ Bucket, Region, Key, ACL: public-read })`。
- 缺 key -> 400 Missing key；缺配置 -> 500（同 3.3 文案）。
- 与 3.3 共用同一组 COS 环境变量。两个路由构成照片字节出站到 *.myqcloud.com 的完整闭环。

### 3.5 app/api/face-analysis/route.ts 【推断：文件在仓库索引中，但本次快照未加载其内容】
- 角色：POST，接收已上传图片引用，调用分析并返回结果 JSON；是结果面板数据的生产方。
- 已验证的返回体消费端证据（lib/analytics/useResultView.ts）：至少含 shape.faceShape（或 face_shape / shape）。Change 验收要求面板同时呈现六类概率、面部测量、造型建议，故返回体应包含这三块，确切字段名待读源码确认。
- 改造处置：整个接口删除，分析迁入浏览器端。

### 3.6 app/api/leads/route.ts 【已验证 — 依赖移除的关键阻塞点】
- `import { createClient } from @supabase/supabase-js`；runtime = nodejs。
- getSupabaseClient()：process.env.SUPABASE_URL + (process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.SUPABASE_ANON_KEY)；auth 选项 autoRefreshToken: false、persistSession: false。
- POST `{ email, site? = faceshapedetector }` -> upsert 到 leads 表（onConflict email,site），payload 含 created_at。
- 注意：此路由与照片上传无关，但移除 @supabase/supabase-js 依赖时必须同时改写或删除本路由，否则构建失败（见 §1.2）。

### 3.7 app/api/geo/route.ts 【已验证 — 不在改造范围】
- GET；优先 Vercel 头 x-vercel-ip-country，回退 x-country-code、cf-ipcountry；SOUTH_ASIA 集合 {IN, PK, BD} -> INR，否则 USD。与上传无关，保留不动。

### 3.8 lib/analytics.ts 【已验证 — 保留】
- track(event, params)：dev 环境 console.log；浏览器存在 window.gtag 时转发 GA4。不含照片数据，本地推理后仍可用于埋点。

### 3.9 lib/analytics/useSubmitViewInPage.ts 【已验证 — 保留】
- 入参 `{ targetRef, analysisId, enabled? = true, variant?, site? = yourface.online, tool? = face_shape }`。
- IntersectionObserver threshold [0.5]，稳定 800ms 后上报 `submit_view { site, placement: inpage, analysis_id, variant?, tool }`；每个 analysisId 只发一次。
- 含义：现有面板页存在 in-page CTA 结构，analysisId 是会话级关联键。

### 3.10 lib/analytics/useResultView.ts 【已验证 — 定义结果面板最小数据契约】
- 入参 `{ analysisId, result, startAt?, variant?, site? = yourface.online, tool? = face_shape }`。
- ResultLike = `{ shape?: { faceShape?; face_shape?; shape? } }`；result_type 按 faceShape -> face_shape -> shape 回退。
- 上报 `result_view { site, tool, result_type, analysis_id, latency_ms?, variant? }`；latency_ms = Date.now() - startAt。
- 含义：新的客户端引擎只要产出含 shape.faceShape 的对象即可无缝复用本 hook 与现有埋点语义。

## 4. 结果面板数据结构

### 4.1 已验证契约
- 脸型字段：result.shape.faceShape（string，camelCase 主键；face_shape、shape 为历史回退，新代码统一用 faceShape）。
- 会话键：analysisId（string），被 submit/result 两个 hook 共用；本地推理建议客户端生成（如 crypto.randomUUID()）。
- 延迟：startAt 为毫秒时间戳；本地推理可从选择文件或点击检测起计。

### 4.2 面板展示需求（来自 Change 验收第 2 条）
1. 六类脸型判定结果（含主判定）
2. 概率分布（六类齐全，和为 1）
3. 面部测量（比例型指标）
4. 造型建议（发型 / 胡型 / 眼镜）
版式与现有结果面板一致；现有面板组件本体不在本任务可读范围（见 §6.3）。

### 4.3 六类脸型枚举 【已验证，components/face-shapes-explained.tsx】

| key | 展示名 | slug（图片资源） |
|---|---|---|
| oval | Oval | oval-face-shape |
| round | Round | round-face-shape |
| heart | Heart | heart-face-shape |
| diamond | Diamond | diamond-face-shape |
| square | Square | square-face-shape |
| oblong | Oblong | oblong-face-shape |

### 4.4 建议客户端结果契约（proposal，供引擎任务实现、面板任务消费）

```ts
export type FaceShapeKey = 'oval' | 'round' | 'square' | 'heart' | 'diamond' | 'oblong'

export interface FaceMeasurements {
  faceLengthRatio: number      // 脸长 / 脸宽
  foreheadWidthRatio: number   // 额宽 / 脸宽
  cheekboneWidthRatio: number  // 颧骨宽 / 脸宽
  jawWidthRatio: number        // 下颌宽 / 脸宽
}

export interface FaceAnalysisResult {
  shape: { faceShape: FaceShapeKey }           // 兼容 useResultView
  probabilities: Record<FaceShapeKey, number>  // 六类概率，和为 1
  measurements: FaceMeasurements
  recommendations: { haircuts: string[]; beards: string[]; glasses: string[] }
}
```

- 生命周期要求（Change 验收 1/3 条）：图片仅存于内存（Blob/objectURL/dataURL）；分析完成后随组件卸载或页面刷新丢弃；不写 localStorage/sessionStorage/IndexedDB；不发起任何携带图片内容的请求。刷新或关闭页面即无残留。

## 5. 环境变量清单

| 变量 | 使用位置 | 状态 | 改造处置 |
|---|---|---|---|
| SUPABASE_URL | app/api/leads/route.ts【已验证】；(推断) app/api/upload/init/route.ts | 部分 | 移除依赖时连带处理 |
| SUPABASE_SERVICE_ROLE_KEY | app/api/leads/route.ts【已验证】；(推断) upload/init | 部分 | 同上 |
| SUPABASE_ANON_KEY | app/api/leads/route.ts（回退项）【已验证】 | 已验证 | 同上 |
| Supabase bucket 变量（名称待确认，如 SUPABASE_BUCKET / SUPABASE_STORAGE_BUCKET） | (推断) upload/init | 推断 | 读源码后随路由删除 |
| COS_SECRET_ID | app/api/cos-upload/*【已验证】 | 已验证 | 随签名上传路由删除 |
| COS_SECRET_KEY | 同上【已验证】 | 已验证 | 同上 |
| COS_REGION | 同上【已验证】 | 已验证 | 同上 |
| COS_BUCKET | 同上【已验证】 | 已验证 | 同上 |

验收第 4 条（无 Supabase 环境变量仍可构建运行）：已验证路径上，处理完 leads 路由即可满足；upload/init 一侧待源码确认。注意 pnpm-lock.yaml 不在本任务及常见后续任务可写范围内，移除 package.json 依赖后需由安装/CI 步骤同步锁文件。

## 6. 待确认项（后续任务执行前必须补读）

1. app/api/upload/init/route.ts 源码：确认请求/响应体、Supabase 初始化方式与 bucket 变量名。本次快照索引到但未加载内容；该路径已被可读 glob app/api/** 覆盖，重复发起 scope 请求会被运行时拒绝（见恢复反馈），故按【推断】标注。
2. app/api/face-analysis/route.ts 源码：确认 probabilities / measurements / recommendations 的确切字段名，以及响应是否回传图片 URL。
3. /face-shape-detector-for-men 页面与上传组件：不在本任务可读 glob（app/** 仅含 page.tsx 与 api/**）。验收第 5 条要求完整流程跑在首页，需决定：把检测器组件迁入 app/page.tsx，或调整 FaceDetectorCTA 指向。现有结果面板的位置与样式类名需读取该页源码后对齐。
4. components/hero.tsx 在仓库索引中但未加载：确认其中是否已有上传触发点或隐私文案，避免改造遗漏。

## 7. 隐私文案清单 【已验证】

- app/page.tsx FAQ JSON-LD：Your photos are not stored after analysis.（改造后准确）
- components/why-choose-us.tsx：标题 Privacy-First Face Shape Analysis (No Image Stored)，描述 Your photos are processed locally and never stored on our servers.（当前与服务端上传行为不符，改造后变为准确）
- components/user-reviews.tsx：评价文案 doesnt store my photos（同上）
- components/how-to-use.tsx：Our AI processes your photo and identifies key facial features.（中性表述，可保留）
- 结论：验收第 6 条主要靠行为变为真本地处理来满足；文案层面无需新增任何服务端存储措辞，只需确保不再出现指向 Supabase/存储域名的链接或说明。

## 8. 与 Change 验收的映射

| Change 验收 | 现状 | 改造要点 |
|---|---|---|
| 1 无 /api/upload/init、无 Supabase 域名、无携带图片的出站请求 | upload/init（推断）与 cos-upload 双路径出站 | 删除 §3.2/3.3/3.4 三个路由；前端不再调用任何上传接口 |
| 2 浏览器端生成结果，六类/概率/测量/建议版式不变 | 结果由 /api/face-analysis 产出（推断） | MediaPipe Face Landmarker WASM 客户端推理；按 §4.4 契约产出结果 |
| 3 刷新/关闭后无残留，服务端无副本 | 面板无持久化证据，但照片曾出站 | 全内存 Blob；用后 revokeObjectURL/释放；服务端零副本 |
| 4 移除 @supabase/supabase-js 后仍可构建 | leads 路由仍依赖该包 | 同步重写/下线 leads（§3.6）；package.json 移除 @supabase/supabase-js（可一并移除 cos-nodejs-sdk-v5）；同步锁文件 |
| 5 首页完成上传-检测，加载后可离线出结果 | 首页无上传控件；检测页在子路由 | 检测器落位首页；模型资源静态分发或 CDN 首次加载后缓存，推理不依赖网络 |
| 6 隐私文案与行为一致 | 文案已声称本地处理（§7） | 行为对齐后即满足；不得新增服务端存储链接 |
