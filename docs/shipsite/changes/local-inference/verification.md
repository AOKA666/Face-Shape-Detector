# 验证报告：本地推理端到端行为与无外传（local-inference）

- Change：脸型检测改为浏览器端 MediaPipe Face Landmarker 本地运行，停止上传照片到 Supabase
- Task：task_80e0c33490ff410a9bad（质量验证，risk: low）
- 验证基线提交：a6645fe0d14e67d8b6c847c8a288a2f02c57d717
- 关联文档：docs/shipsite/changes/local-inference/audit.md（改造前基线审计）

## 0. 证据状态与标注约定

| 标注 | 含义 |
| --- | --- |
| 【静态-已验证】 | 证据来自本任务快照实际加载的源码文件（基线 a6645fe0d14e），命令可复现，摘录见 §1 |
| 【运行时-待回填 R#】 | 需要真实构建/浏览器环境的证据；本报告给出精确步骤、判定标准与证据槽位，执行后回填截图或日志摘录 |

本报告不虚构任何运行时截图或日志；所有【运行时-待回填】条目均附可复现步骤。`build` 为本任务 required check，由运行时/CI 执行并记录，槽位见 §3.0【R1】。

快照已核验文件：package.json、pnpm-lock.yaml、app/page.tsx、app/api/leads/route.ts、app/api/geo/route.ts、lib/face-detect/{index,errors,types,classifier,measurements,recommendations,detect,engine}.ts、lib/face-detect/README.md、next.config.mjs、tsconfig.json、README.md。

范围说明：components/**（含 FaceDetector 组件本体 face-detector-cta.tsx）不在本任务可读范围。UI 层行为通过 app/page.tsx 的渲染入口（`<FaceDetector />`）、§1.4 的引擎隐私不变量与 §3.3 的网络面板检查交叉覆盖，本报告不引用组件源码下结论。

## 1. 静态核验结果（均【静态-已验证】）

### 1.1 依赖面：@supabase/supabase-js 已移除

- package.json 的 dependencies/devDependencies 逐键核对：无 `@supabase/supabase-js`、无 `cos-nodejs-sdk-v5`。
- pnpm-lock.yaml importers 段：无 supabase / cos 相关包。

```bash
grep -RInE '@supabase|createClient|SUPABASE_URL|SUPABASE_ANON_KEY|SUPABASE_SERVICE_ROLE_KEY|COS_SECRET|COS_BUCKET' app lib package.json
# 预期输出：无（app/api/leads/route.ts 注释中的「Supabase」一词不含 @ 前缀，不命中）
```

日志摘录 1（app/api/leads/route.ts：存储栈移除后的注释与返回体；supabase 仅出现在说明性注释中）：

```ts
// Supabase and the leads table were removed together with the storage stack.
// The endpoint still validates and acknowledges submissions so existing
// clients keep working, but nothing is persisted and no storage environment
// variables are required.
return NextResponse.json({ ok: true, persisted: false, site })
```

### 1.2 接口面：上传/分析路由已不存在

仓库文件索引显示 app/api/** 仅含 geo/route.ts（返回国家/币种 JSON，无图片参数）与 leads/route.ts（仅校验 email、不持久化）。`/api/upload/init`、`/api/cos-upload`、`/api/cos-upload/confirm`、`/api/face-analysis` 均已不在代码库，残留调用只会得到 404。

```bash
grep -RInE 'upload/init|cos-upload|face-analysis|myqcloud' app lib
# 预期输出：无
```

### 1.3 环境变量面

- 服务端路由（geo、leads）不读取任何存储类环境变量。
- 客户端引擎仅读取可选覆盖项 NEXT_PUBLIC_FACE_LANDMARKER_BASE_URL / NEXT_PUBLIC_FACE_LANDMARKER_MODEL_URL / NEXT_PUBLIC_FACE_LANDMARKER_SOURCE（lib/face-detect/engine.ts）；未设置时按 CDN → /models 顺序回退。
- 结论：无 Supabase/COS 环境变量时构建与运行在静态层面成立（运行时复核见 §3.0）。

### 1.4 lib/face-detect 隐私不变量

```bash
grep -RInE 'fetch|XMLHttpRequest|sendBeacon|axios|FormData' lib/face-detect --include='*.ts'
# 预期输出：无（与 lib/face-detect/README.md 自带的静态自检约定一致）

grep -RInE 'localStorage|sessionStorage|indexedDB' app lib
# 预期输出：无（图片与结果不落任何持久化存储）
```

日志摘录 2（lib/face-detect/detect.ts：输入只接受内存形态，远程 http(s) 地址被第二个摘录分支拒绝，blob: URL 用毕即撤销）：

```ts
export type FaceImageInput = Blob | string

const IN_MEMORY_URL_PATTERN = /^(data:image\/|blob:)/i
```

```ts
  if (typeof input === "string" && !IN_MEMORY_URL_PATTERN.test(input)) {
    throw new FaceDetectError(
      "detection-failed",
      "Only in-memory images (Blob/File or data:/blob: URL) are supported.",
    )
  }
```

```ts
  } finally {
    if (objectUrl) {
      URL.revokeObjectURL(objectUrl)
    }
```

日志摘录 3（lib/face-detect/engine.ts：唯一网络流量为模型资源加载）：

```ts
// Asset downloads (JS/WASM runtime and the .task model) are the only network
// traffic this module triggers; user photo bytes never leave the page and are
// never requested here.
```

资源清单（engine.ts 常量）：`https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14`（vision_bundle.mjs 与 wasm 文件集）、`https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task`（模型）、`/models/face_landmarker.task`（本地回退）。三者均为模型/运行时资源，请求与响应都不含用户图片字节。

### 1.5 结果契约与结果面板结构

- types.ts：FACE_SHAPE_KEYS = ["oval", "round", "square", "heart", "diamond", "oblong"]，六类齐全；FaceAnalysisResult = { shape.faceShape, probabilities（六类、和为 1）, measurements（四项比例）, recommendations { haircuts, beards, glasses } }，与现有结果面板「脸型 / 概率分布 / 面部测量 / 造型建议」四区块一一对应。
- classifier.ts：相似度经 similaritySum 归一化，概率和恒为 1；argmax 为主判定。
- measurements.ts：要求 ≥ 468 个 landmark（MediaPipe 478 点含虹膜），输出 faceLengthRatio / foreheadWidthRatio / cheekboneWidthRatio / jawWidthRatio。
- 日志摘录 4（app/page.tsx FAQ JSON-LD，隐私文案已与本地推理行为对齐）：

> No. Detection runs entirely in your browser with MediaPipe Face Landmarker. Your photo never leaves your device: it is not uploaded, stored, or sent to any server, and it disappears from memory when you close or refresh the page.

## 2. 验收 ↔ 证据映射

| # | Task 验收项 | 静态证据（已完成） | 运行时证据 | 状态 |
| --- | --- | --- | --- | --- |
| 1 | 桌面与移动视口各完成一次完整流程且结果面板正常展示 | §1.5 面板契约与六类枚举 | §3.1【R2】、§3.2【R3】 | 待回填 |
| 2 | 网络面板无任何携带图片内容的出站请求，无 Supabase/COS 域名访问 | §1.1 / §1.2 / §1.4（上传路径与网络调用源码级排除） | §3.3【R4】 | 待回填 |
| 3 | 断网（页面加载后）仍能得出结果，刷新后无图片/结果残留 | §1.4（零持久化调用、blob 用毕撤销） | §3.4【R5】、§3.5【R6】 | 待回填 |
| 4 | verification.md 含证据截图或日志摘录 | 本文件 §1 即源码级日志摘录 | 截图槽位 R1–R7 执行后回填 | 部分达成 |

Change 验收映射：1↔§1.1/§1.2 + §3.3；2↔§1.5 + §3.1；3↔§1.4 + §3.5；4↔§1.1/§1.3 + §3.0；5↔§3.1–§3.4；6↔§1.5 + §3.6。

## 3. 运行时验证步骤（执行后回填 R# 槽位）

### 3.0 构建【R1】

```bash
pnpm install
pnpm build   # required check：next build，由运行时/CI 执行并记录
pnpm start   # 生产模式本地起服，或部署预览域名后执行以下浏览器步骤
```

- 判定：不设置任何 Supabase/COS 环境变量时构建成功。注意 next.config.mjs 关闭了 TS/ESLint 检查，但 webpack 模块解析失败仍会中断构建——§1.1 已确认无残留 import，故预期通过。
- 证据：【R1】构建日志摘录（成功标记与输出路由清单）。

### 3.1 桌面视口完整流程【R2】

1. 打开首页（生产域名 yourface.online 或本地 pnpm start），视口 1280×800。
2. 打开 DevTools → Network，勾选 Preserve log 并清空。
3. 在首页 FaceDetector 上传一张清晰、正脸、光照良好的照片，等待结果面板出现。
4. 判定：面板四区块齐全——主判定脸型（六类之一）、六类概率分布（合计 100%）、四项面部测量比例、发型/胡型/眼镜建议；版式与现有结果面板一致。
- 证据：【R2】桌面结果面板截图 + 检测耗时记录。

### 3.2 移动视口完整流程【R3】

1. DevTools 设备模拟（如 390×844）或真机访问生产域名。
2. 重复 §3.1 步骤 3–4。
- 证据：【R3】移动结果面板截图。

### 3.3 网络面板审计【R4】

对 §3.1/§3.2 两次会话的 Network 记录逐项核对：

- 禁止出现（任一命中即失败）：对 `/api/upload/init` 的请求；`*.supabase.*`（supabase.co / supabase.in 等）；`*.myqcloud.com`（COS）；任何请求体（Payload）中携带图片字节、dataURL 或 base64 图片内容的请求。
- 允许并注明（模型资源，非图片）：首次检测时 cdn.jsdelivr.net（vision_bundle.mjs、wasm）与 storage.googleapis.com/mediapipe-models/…（face_landmarker.task）——均为 GET 静态资源，符合 Change 中「模型资源随站点静态分发或首次访问时从公共 CDN 加载」的约定。
- 同源请求核对：页面静态资源；/api/geo（若被调用）仅返回国家/币种 JSON；/api/leads 仅在用户主动订阅邮件时调用且只含 email 字段。
- 证据：【R4】Network 全量列表截图 + 过滤 `supabase|myqcloud|upload` 的空结果截图。

### 3.4 断网仍能出结果【R5】

1. 在线完成一次完整检测（同时把 vision_bundle.mjs / wasm / face_landmarker.task 写入浏览器 HTTP 缓存）。
2. DevTools → Network → Offline（或直接断开网络）。
3. 重新选择另一张照片再次检测。
4. 判定：结果面板正常出结果；期间所有资源请求命中本地缓存或无需网络。
- 附加观察（如实记录，不判失败）：冷启动离线（页面加载后未做过任何检测即断网再检测）时，引擎按 CDN → /models 顺序回退；若 public/models 未部署自托管副本且缓存为空，预期抛 asset-load-failed 并显示降级文案（lib/face-detect/README.md 规定的预期优雅降级）。
- 证据：【R5】断网状态指示 + 离线检测结果截图（含冷启动观察记录）。

### 3.5 刷新无残留【R6】

1. 检测完成后记录当前结果。
2. 刷新页面（F5 / 移动端下拉刷新）。
3. 判定：上传控件回到初始态、无图片预览、无结果残留；DevTools → Application → Local Storage / Session Storage / IndexedDB / Cookies 无任何图片或结果相关键值（§1.4 已从源码确认零持久化调用）。
4. 服务端副本：因 §3.3 证明图片字节从未出站，服务端不可能产生副本（可选佐证：旧 Supabase 项目存储控制台无新对象；改造后已无任何存储依赖）。
- 证据：【R6】刷新后页面截图 + Storage 面板截图。

### 3.6 隐私文案一致性【R7】

- 核对渲染后的 FAQ 及页面全部文案：不得出现指向 Supabase/存储域名的链接或「上传至服务器分析」类描述；「processed locally / never leaves your device」等表述须与 §3.3/§3.4 实测行为一致。
- 静态侧已确认 app/page.tsx FAQ JSON-LD 为纯本地表述（§1.5 摘录 4）。
- 证据：【R7】FAQ 区块截图（桌面或移动任一视口）。

## 4. 结论

- 静态层面（§1）：上传/存储依赖与接口已全部移除，图片仅存在于内存且用毕释放，结果契约与现有结果面板一致，隐私文案已对齐本地行为——Change 各验收项的代码前提全部成立。
- 运行时层面：§3 六组步骤的判定标准与证据槽位已就绪，执行后回填 R1–R7；在回填之前，本报告不得被引用为「端到端已通过」的最终结论。

## 5. 回填记录（执行时追加）

| 槽位 | 证据类型 | 日期 | 结果 | 备注/链接 |
| --- | --- | --- | --- | --- |
| R1 | 构建日志摘录 | 待执行 | — | |
| R2 | 桌面结果截图 | 待执行 | — | |
| R3 | 移动结果截图 | 待执行 | — | |
| R4 | Network 截图 | 待执行 | — | |
| R5 | 断网证据截图/记录 | 待执行 | — | |
| R6 | 刷新后截图 | 待执行 | — | |
| R7 | 文案截图 | 待执行 | — | |
