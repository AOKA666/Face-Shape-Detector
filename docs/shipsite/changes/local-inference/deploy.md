# 部署说明：本地推理改造发布（local-inference）

- Change：脸型检测改为浏览器端 MediaPipe Face Landmarker 本地运行，停止上传照片到 Supabase
- Task：task_7beaf0790e3f4427a70a（平台集成，risk: medium）
- 基线提交：8430eb52e6bb（集成自 a6645fe0d14e / de0230ec2a39）
- 目标环境：Vercel，生产域名 yourface.online
- 关联文档：verification.md（端到端验证，R1–R7 槽位）、audit.md（改造前基线审计）

## 1. 构建校验（无 Supabase 环境变量）

静态核验结论（本任务快照实际加载 package.json、pnpm-lock.yaml、next.config.mjs、middleware.ts、tsconfig.json）：

1. package.json 的 dependencies/devDependencies 无 `@supabase/supabase-js`、无 `cos-nodejs-sdk-v5`；pnpm-lock.yaml 的 importers 与 packages 段均无 supabase/COS 相关包。项目不存在任何需要存储密钥的依赖。
2. middleware.ts 仅做路径小写 301 重定向、/yourface.online/blog 归一化与 admin 会话守卫（cookie `admin-session`），无存储客户端初始化，不读取任何 `SUPABASE_*` / `COS_*` 变量。
3. next.config.mjs 虽设置 `typescript.ignoreBuildErrors` / `eslint.ignoreDuringBuilds`，但 webpack 模块解析失败仍会中断构建；由于代码库已无任何残留 import（前一集成任务完成依赖移除与路由删除），`next build` 在零 Supabase 环境变量下预期通过。
4. `build`（next build）为本任务 required check，由运行时/CI 执行并记录，本文件不自行报告构建结果。

构建命令：

```bash
pnpm install
pnpm build
```

判定标准：不设置任何 `SUPABASE_*`、`COS_*` 变量时构建成功。

环境变量清单（全部可选，缺省即用公共 CDN，构建/运行均不需要）：

| 变量 | 用途 |
| --- | --- |
| NEXT_PUBLIC_FACE_LANDMARKER_BASE_URL | 覆盖 tasks-vision WASM 运行时来源 |
| NEXT_PUBLIC_FACE_LANDMARKER_MODEL_URL | 覆盖 face_landmarker.task 模型来源 |
| NEXT_PUBLIC_FACE_LANDMARKER_SOURCE | 显式指定来源（cdn / models） |

## 2. MediaPipe WASM/模型资源的网络与 CSP 确认

生产环境加载的三类静态资源：

| 资源 | 来源 | 说明 |
| --- | --- | --- |
| vision_bundle.mjs + WASM 文件集 | https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14 | 推理运行时，GET 静态资源 |
| face_landmarker.task | https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task | 模型，GET 静态资源 |
| /models/face_landmarker.task | 同源回退 | 若站点部署自托管副本，可作 CDN 之后的回退来源 |

next.config.mjs 当前未配置 `headers()` 或任何 CSP，Vercel 默认不注入阻止性安全头，上述 CDN/存储来源不会被网络策略阻断；图片只存在于页面内存（Blob/dataURL），不产生任何携带图片内容的出站请求。

若未来启用安全头/CSP，必须放行以下指令，否则推理无法初始化（该要求已同步以注释固化在 next.config.mjs 中）：

- `script-src`：`https://cdn.jsdelivr.net`，并加 `'wasm-unsafe-eval'`（WASM 编译必需）
- `worker-src`：`blob:`（tasks-vision 在 worker 中加载 WASM）
- `connect-src`：`https://cdn.jsdelivr.net` 与 `https://storage.googleapis.com`（运行时与模型下载）
- `img-src`：`blob:` `data:`（预览图与推理输入在内存中生成）

## 3. sitemap / robots 影响确认

- app/sitemap.xml/route.tsx：URL 清单全部为站内页面与 /blog/*，无任何 Supabase/存储域名引用；改造不改变页面路径集合，无影响。
- app/robots.txt/route.ts：仅输出 User-agent/Allow/Disallow 与指向同源 /sitemap.xml 的 Sitemap 行，无影响。
- middleware.ts 的重定向规则（小写化、blog 归一、admin 守卫）与首页/检测入口路径无冲突，无影响。
- 结论：两个 SEO 动态路由均不依赖 Supabase 环境变量，构建与运行不受本次改造影响。

## 4. yourface.online 发布说明（生产）

【v0.2 本地推理发布】

- 脸型检测完全在浏览器内运行：MediaPipe Face Landmarker（478 个三维人脸关键点，WASM，CPU/WebGL 推理）。照片不上传、不落盘，刷新或关闭页面后无任何残留，服务端不存在图片副本。
- 网络流量仅限：站点静态资源；首次检测时从公共 CDN 下载模型与 WASM 运行时（此后命中浏览器缓存，页面加载后断网亦可出结果）；/api/geo 与 /api/leads 与图片无关。
- 移除项：`@supabase/supabase-js` 依赖、/api/upload/init、/api/cos-upload（含 confirm）、/api/face-analysis 及全部存储环境变量。
- 运维提示：Vercel 项目无需配置任何存储类环境变量；如需自托管模型，将 face_landmarker.task 放入 public/models/ 即可启用同源回退。
- 回滚方案：回滚到上一集成提交即可恢复旧版本（旧版本需要 Supabase/COS 环境变量）；本地推理版本与旧上传接口无兼容依赖，可独立回退。

发布前检查清单：

1. CI `build`（next build，无 Supabase 变量）通过 —— 由运行时/CI 记录，不自报。
2. Vercel 环境变量面板清理残留的 SUPABASE_*/COS_* 条目（可选，非必需）。
3. 部署后在 yourface.online 桌面（如 1280×800）与移动（如 390×844）视口各完成一次上传-检测，网络面板确认无 /api/upload/init、无 Supabase 域名、无携带图片内容的出站请求（对应 verification.md §3.1–§3.3 的 R2/R3/R4）。
4. 页面加载完成后断网再次检测可出结果（R5）；刷新后无图片/结果残留（R6）；隐私文案与实际行为一致（R7）。

## 5. 结论

- 构建：无 Supabase 环境变量的前提在静态层面全部成立，required check `build` 由运行时/CI 裁决并记录。
- 网络：当前无 CSP，MediaPipe CDN/WASM/模型来源可正常加载；未来启用 CSP 时按 §2 指令清单放行。
- SEO：sitemap/robots 不受改造影响。
- 发布材料：§4 可直接用于 yourface.online 的生产发布说明。