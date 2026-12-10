# 首页分析埋点时序、去重与回归审查

- Change：增长策划 `strat-2026-12-08-fbf21bec`
- Task：`task_15e1c130cdff4e27aebb`
- 审查范围：`components/hero.tsx`、`lib/analytics.ts`、`lib/analytics/useResultView.ts`、`lib/analytics/useSubmitViewInPage.ts`、`app/page.tsx`、`package.json`

## 结论

静态审查通过。首页三个动作均复用既有 `lib/analytics.ts` 的 `track` 通道，没有新增第三方脚本或独立分析请求。实现中的事件入口、触发时序和去重依据如下。

## 事件入口与时序

| 动作 | 事件 | 唯一触发入口 | 触发时序 | 去重依据 |
| --- | --- | --- | --- | --- |
| 上传照片 | `fun:use` | `components/hero.tsx` 的 `handleFileChange` | 文件选择成功后、调用本地分析引擎前发送 | `trackedActionsRef` 使用 `use:${analysisId}` 作为键，同一分析只发送一次 |
| 检测完成 | `fun:result` | `handleFileChange` 中 `await analyzeFaceImage(file)` 成功返回之后 | 只有分析引擎成功产出 `analysis` 后才发送；失败进入 catch，不发送检测完成事件 | `trackedActionsRef` 使用 `result:${analysisId}` 作为键，同一分析只发送一次 |
| 查看结果 | `result_view` | `useResultView` hook | `result` 已设置且结果面板渲染后，hook 对 `resultPanelRef` 建立 `IntersectionObserver`；面板发生可见交集时发送 | hook 内 `firedIdsRef` 按 `analysisId` 记录已发送事件，并在 observer 回调中再次检查 |

### 逐项核对

1. **上传动作**：`handleFileChange` 仅在确实取得文件后创建 `analysisId`、进入 analyzing 状态并发送 `fun:use`。同一文件输入再次产生的新文件会获得新的 analysis ID，因此代表新的上传动作；相同分析不会重复发送。
2. **检测完成动作**：`fun:result` 的调用位于 `await analyzeFaceImage(file)` 成功返回之后、`setResult(analysis)` 之前，因此不会早于分析引擎产出结果。分析失败时不会发送该事件。`trackedActionsRef` 以 `result:${analysisId}` 做二次检查。
3. **查看结果动作**：`resultPanelRef` 绑定在 `{result && ...}` 结果面板根节点上。`useResultView` 只有在 `analysisId` 和 `result` 均存在时才建立观察器，并在目标元素与 viewport 相交时调用 `track("result_view", ...)`；回调中先检查 `firedIdsRef`，发送后记录 ID 并断开 observer，因此重渲染不会重复发送。
4. **通道复用**：三个事件最终都调用 `lib/analytics.ts` 的 `track`。该函数仅在开发环境写 console，并在浏览器存在 `window.gtag` 时转发给既有 gtag-compatible 分析通道；本次改动没有引入新的脚本、SDK、网络端点或分析凭据。

## 回归范围确认

- 未修改 `lib/face-detect/**` 的检测算法、分类器、测量或建议生成逻辑。
- 未修改本地文件处理、object URL 创建/回收或 `analyzeFaceImage` 调用方式；上传行为仍是浏览器本地处理。
- 未修改 `app/page.tsx`、路由配置、页面布局、样式类名或视觉设计。
- 未新增第三方脚本、依赖、API 路由或独立页面。
- `app/page.tsx` 仍通过既有 `<Hero />` 渲染首页上传和结果面板。

## 检查状态

- `npm run lint`：本次审查未执行；由运行时或 repository CI 的 required check 执行并记录结果。
- `npm run build`：本次审查未执行；由运行时或 repository CI 的 required check 执行并记录结果。
- 事件时序、结果面板可见性条件和单次上报行为：已依据上述源码逐项静态核对；实际浏览器与构建结果以 CI/runtime 记录为准。

本记录未声称提交、部署、线上验证或 CI 检查已经通过。
