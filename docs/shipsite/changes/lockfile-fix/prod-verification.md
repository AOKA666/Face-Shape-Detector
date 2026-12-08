# 生产部署验证记录：合并后 Vercel 正式站验收（prod-verification）

- Change：修复正式站部署：重新生成依赖锁文件
- Task：task_dd01830c4e0b42769cbf（合并后验证 Vercel 生产部署与线上验收，risk: medium）
- 本任务基线提交：f356dd881d43（含修复提交 d00e81960493 与审查记录 8fda695a89ae 的集成分支 shipsite/change-chg-a718aa2578a94ff3b0fc-v1）
- 本任务性质：验证与记录，不修改生产代码；Required check：repository CI (shipsite-check) 由运行时/CI 执行并记录，本文件不自报

## 0. 证据标注约定

| 标注 | 含义 |
| --- | --- |
| 【静态-已验证】 | 证据来自本任务快照（基线 f356dd881d43）实际加载的文件内容 |
| 【运行时-待回填 R#】 | 需真实部署后的网络/浏览器证据；给出精确步骤与判定标准，执行后回填 |

本文件不虚构任何 HTTP 响应、部署日志或埋点结果；所有线上条目均附可复现步骤。

## 1. 部署前置状态（截至本快照）

- 运行日志截至基线 f356dd881d43 仅记录到：修复补丁提交 d00e81960493（2 个文件、1 处编辑：package.json 1 处编辑 + package-lock.json 重写）→ 集成至 shipsite/change-chg-a718aa2578a94ff3b0fc-v1（3644639b450b）→ 审查记录 review-regen.md（结论 PASS）→ 审查补丁 8fda819…/8fda695a89ae 集成（f356dd881d43）。
- **日志中尚无「修复分支合并入 main」「Vercel 生产部署成功」的运行时记录**。因此本文件不得预填任何线上结果；§3 各项必须在实际部署完成后执行并回填。在回填完成前，本文件不得被引用为「正式站已恢复」的最终结论。

## 2. 静态可判定的部署前置条件

### 2.1 图标产物由构建确定性生成【静态-已验证】

- `scripts/generate-icons.mjs` 在 `npm run build`（`node scripts/generate-icons.mjs && next build`）期间生成：
  - `public/logo.png`（512×512）
  - `public/apple-touch-icon.png`（180×180）
  - `public/icon-192.png`（192×192）
- 产物为纯 Node（zlib + Buffer）编码的 PNG，字节流以魔数 `89 50 4E 47 0D 0A 1A 0A` 开头。
- `next.config.mjs` 保持 `output: "export"`，`public/**` 随静态导出进入 `out/`，由 Vercel 直接托管。
- 推论：只要生产部署成功，`/logo.png` 与 `/apple-touch-icon.png` 必然是静态图片资源；顶栏 logo 引用同一 `/logo.png`，不存在裂图的资源侧成因。

### 2.2 gtag 通道单次转发【静态-已验证】

- `lib/analytics.ts` 的 `track()`：每次调用恰好执行一次 `window.gtag("event", event, params)`，无重试、无队列、无重复发送逻辑。

### 2.3 已知 hooks 的去重守卫【静态-已验证】

- `lib/analytics/useResultView.ts`：`result_view` 每 `analysisId` 经 `firedIdsRef` 守卫只发送一次，IntersectionObserver 命中后即 disconnect。
- `lib/analytics/useSubmitViewInPage.ts`：`submit_view` 每 `analysisId` 经 `firedIdsRef` + 稳定可见计时器守卫只发送一次。
- 「上传照片」「检测完成」两个事件的发送代码位于快照未加载的页面组件（`app/page.tsx` 等），静态层面仅可确认其经同一 `track()` 通道（单次转发）；「各发一次、不重复」须由 §3.4 浏览器实测裁决。

## 3. 线上验收步骤（可复现）

### 3.1 新版本返回【R1】

```bash
curl -sSI https://www.yourface.online
curl -sS https://www.yourface.online | grep -o 'logo.png' | head -n1
```

- 判定：HTTP 200；HTML 引用顶栏 logo（`/logo.png`）；响应头 `x-vercel-id`/部署时间晚于合并时间，确认是合并后的新版本（含积压改动：Logo 图标生成 + 首页埋点）。

### 3.2 图标资源【R2】

```bash
curl -sS -o /dev/null -w '%{http_code} %{content_type}\n' https://www.yourface.online/logo.png
curl -sS -o /dev/null -w '%{http_code} %{content_type}\n' https://www.yourface.online/apple-touch-icon.png
curl -sS https://www.yourface.online/logo.png | head -c 8 | od -An -tx1
```

- 判定：两 URL 均 `200 image/png`；响应体前 8 字节为 `89 50 4e 47 0d 0a 1a 0a`。

### 3.3 顶栏无裂图【R3】

- 浏览器打开 https://www.yourface.online：顶栏 logo 正常渲染；DevTools Network 无图片请求 4xx/5xx；无 broken-image 占位。

### 3.4 三个埋点事件各发一次【R4】

- 浏览器 DevTools → Network 过滤 `collect`/`gtag`（或 GA DebugView），依次执行一次完整流程：
  1. 上传照片 → 事件 ①（upload 类）；
  2. 检测完成 → 事件 ②（detection/detect 类）；
  3. 查看结果 → `result_view` 事件 ③。
- 判定：三个事件在 `window.gtag`/网络层各恰好出现一次；`result_view` 与 `submit_view` 不混淆计数（本次验收只计 ①②③）；同一次操作内无重复请求；若复测，先刷新页面重置去重状态并逐次记录。

## 4. 回填记录

| 槽位 | 证据类型 | 日期 | 结果 | 备注 |
| --- | --- | --- | --- | --- |
| R1 | https://www.yourface.online 200 + 新版本证据（响应头/页面特征） | 待执行 | — | 需合并入 main 且部署成功后 |
| R2 | /logo.png、/apple-touch-icon.png 状态码/Content-Type/PNG 魔数 | 待执行 | — | §3.2 命令输出 |
| R3 | 顶栏 logo 渲染截图/Network 无图片失败 | 待执行 | — | 浏览器实测 |
| R4 | 三个 gtag 事件各一次的网络面板/DebugView 记录 | 待执行 | — | 浏览器实测 |

## 5. 结论与阻塞声明

- 静态层面：生产验收的全部资源侧与埋点通道前置条件均已在快照内确认（§2）。
- 运行时层面：本任务快照内无「合并入 main + Vercel 生产部署成功」记录，且本 Agent 无网络/浏览器执行能力，故【R1–R4】全部待真实部署后回填。在回填完成前，Change 验收第 2–4 条（正式站新版本、图标 200、埋点各发一次）处于**未验证状态**，本文件不得冒认。
