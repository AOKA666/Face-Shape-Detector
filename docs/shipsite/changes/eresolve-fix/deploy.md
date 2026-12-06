# 部署结论与验证记录：ERESOLVE 修复（eresolve-fix / align-dependencies）

- Change：chg-e93a5f94d4ef4bbd902f（对齐 React 相关依赖版本，修复构建安装 ERESOLVE 失败）
- Task：task_fdfd4ad2dc1547ba8550（预览部署验证与合并，risk: medium）
- 评审基线：review.md（通过），审计基线：audit.md
- 包管理器：npm（package-lock.json 为唯一锁文件，CI npm 缓存键基于其哈希）
- 生产域名：https://yourface.online

## 1. 依赖对齐结论（已合入基线）

- `react` / `react-dom`：`^18.3.1`；`@types/react`：`^18.3.12`、`@types/react-dom`：`^18.3.1`，主次版本匹配。
- 移除误加依赖 `vue-router: latest`（无代码引用，见 audit.md §2）。
- peer 树核查（review.md §2）：next 14.2.25、recharts 2.15.4、全部 @radix-ui/react-*、react-hook-form、embla-carousel-react、vaul、sonner、cmdk、next-themes 在 React 18 下均满足，**无需 npm overrides**。
- ERESOLVE 三个直接来源（react 19 vs @types/react 18、recharts 2.x 不含 19、早期 Radix peer 不含 19）全部解除。

## 2. 构建安装验证（npm ci）

判定标准：干净环境 `npm ci` 成功完成，无 ERESOLVE 输出。

- 生成命令（audit.md §4）：`rm -rf node_modules && rm -f package-lock.json && npm install && npm ci && npm run build`。
- required checks 由运行时/仓库 CI 执行并记录，本文件不自报结果：
  - `repository CI check: deploy preview succeeds`
  - `repository CI check: production merge passes`
- CI npm 缓存键基于重建后的 package-lock.json，已自动失效并重建，无需改工作流。

## 3. 预览部署验证槽位【P1】

步骤：

1. 在依赖修复 CI 通过后触发预览部署。
2. 判定：部署成功且预览站点可访问（HTTP 200，首页正常渲染）。
3. 在预览站首页 FaceDetector 上传一张真实人脸照片，判定：显示本地脸型概率与建议（六类概率、四项测量、造型建议），不出现「Upload failed」。

证据回填：

| 槽位 | 内容 | 状态 |
| --- | --- | --- |
| P1a | 预览部署 URL + 可访问确认 | 待运行时执行 |
| P1b | 预览站首页真实照片检测结果截图 | 待运行时执行 |

## 4. 被阻塞改动的重新执行与合并【P2】

ERESOLVE 解除后需在新基线上重新执行并合并：

1. **chg_cea5e176c484414e977d（锁文件修复）**：在新基线重新生成一致的 package-lock.json，`npm ci` 可复现安装。其首次尝试曾连续 4 次在同一处失败（锁文件与 package.json 不一致导致 ERESOLVE），本改动统一版本后该根因已消除。
2. **chg_8609e5cfb76944a1a62a（首页本地检测）**：重新执行后，正式站 yourface.online 首页上传真实人脸照片应返回本地脸型概率与建议，无「Upload failed」。本地推理管道（lib/face-detect/*：measurements → classifier → recommendations）与结果契约 shape.faceShape 已就绪（见 local-inference/verification.md §1.5）。

两者合并到 main 由运行时执行并记录（required check: production merge passes）。

| 槽位 | 内容 | 状态 |
| --- | --- | --- |
| P2a | chg_cea5e176c484414e977d 重执行并合并记录 | 待运行时执行 |
| P2b | chg_8609e5cfb76944a1a62a 重执行并合并记录 | 待运行时执行 |

## 5. 正式站验证【P3】

步骤：合并上线后，在 https://yourface.online/ 上传真实人脸照片。

- 判定：返回本地脸型概率与建议；页面无「Upload failed」；无任何携带图片内容的出站请求（检测全在浏览器内，见 lib/face-detect/README.md 隐私不变量）。

| 槽位 | 内容 | 状态 |
| --- | --- | --- |
| P3a | 正式站首页真实照片检测结果截图 | 待执行 |
| P3b | 「Upload failed」零出现的确认记录 | 待执行 |

## 6. 结论

- 静态层面：依赖版本已对齐（React 18 系列，类型包匹配，无 overrides 需求），ERESOLVE 根因解除；被阻塞的两项改动可安全重执行。
- 运行时层面：`npm ci` 成功、预览部署可访问、两项改动合并上线、正式站首页无「Upload failed」四项验收均由运行时/CI 裁决并记录；本文件在相应槽位（P1–P3）回填前不得被引用为「部署已通过」的最终结论。

## 7. 回填记录

| 槽位 | 日期 | 结果 | 备注/链接 |
| --- | --- | --- | --- |
| P1a | 待执行 | — | |
| P1b | 待执行 | — | |
| P2a | 待执行 | — | |
| P2b | 待执行 | — | |
| P3a | 待执行 | — | |
| P3b | 待执行 | — | |
