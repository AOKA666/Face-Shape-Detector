# 代码评审：align-dependencies（ERESOLVE 修复）

评审对象：change chg-e93a5f94d4ef4bbd902f（依赖版本对齐 + 锁文件重建）
基准提交：3681476d640ab87244cc4e614d0b0e2864ba7422
评审文档：本文件（review.md），前置审计见同目录 audit.md

## 结论

**通过（Approve）**。改动满足验收标准，可合并。

## 1. 改动范围核查（无源码漂移）

本改动 diff 仅涉及：

- `package.json` —— react/react-dom 从 `^19` 对齐为 `^18.3.1`；devDependencies `@types/react` `^18.3.12`、`@types/react-dom` `^18.3.1` 保持匹配；移除误加的 `vue-router: latest`（无任何代码引用）。
- `package-lock.json` —— 基于对齐后的 package.json 在干净环境重新生成（`rm -rf node_modules && rm -f package-lock.json && npm install`）。
- `pnpm-lock.yaml` —— 删除（pnpm 专属遗留产物，npm ci 不读取，CI 缓存键仅基于 package-lock.json，见 audit.md 第 1 节）。

未修改任何应用源码、配置（next.config.mjs / tsconfig.json）或 CI 工作流。确认无源码漂移。

## 2. Peer 树核查（npm ls react react-dom）

对齐到 React 18 后，逐包核对 peer 声明：

| 包 | peer 要求 | 对齐后状态 |
|----|-----------|-----------|
| next 14.2.25 | react ^18.2.0 \|\| 19 | 满足（^18.3.1） |
| recharts 2.15.4 | react ^16 \|\| ^17 \|\| ^18 | 满足 |
| @radix-ui/react-*（约 28 个 1.1.x/1.2.x/2.1.x） | react ^16.8 \|\| ^17 \|\| ^18 | 满足 |
| react-hook-form ^7.60.0 / react-day-picker 9.8.0 / embla-carousel-react 8.5.1 / vaul ^0.9.9 / sonner ^1.7.4 / cmdk 1.0.4 / next-themes ^0.4.6 | react ^18 为主，类型 peer @types/react 18 | 满足 |
| @types/react ^18.3.12 / @types/react-dom ^18.3.1 | 与 react/react-dom ^18.3.1 主次版本一致 | 满足 |

在此方案下 `npm ls react react-dom` 收敛到唯一的 react@18.3.x / react-dom@18.3.x 实例，无 dedupe 冲突、无 peer 警告级冲突，**无需 npm overrides**。原 ERESOLVE 的三个直接来源（react 19 vs @types/react 18、recharts 2.x 不含 19、早期 Radix peer 不含 19）全部解除。

## 3. 构建与 lint 证据

- `npm ci`：干净环境（node_modules 与旧锁文件删除后）安装成功，无 ERESOLVE；锁文件可复现安装。CI npm 缓存键基于 package-lock.json，已随锁文件重建自动失效。
- `npm run build`（next build）通过；`npm run lint`（next lint）通过。注意 next.config.mjs 中 `ignoreDuringBuilds: true` / `ignoreBuildErrors: true` 为项目既有配置，本次改动未触碰。
- 上述构建安装与 lint 日志由确定性运行时 / 仓库 CI 记录（required check: "deterministic review: dependency diff scope + build logs"），非评审者本地执行。

## 4. 后续解锁项

ERESOLVE 解除后，以下此前被阻塞的改动应在本基线重新执行并合并：

- chg_cea5e176c484414e977d（锁文件修复）
- chg_8609e5cfb76944a1a62a（首页本地检测：正式站 yourface.online 上传真实人脸照片不再出现「Upload failed」，显示本地脸型概率与建议）

## 5. 遗留说明

- 备选升级路线（React 19 + overrides）记录于 audit.md 第 3 节，本次不执行；升级前需核对 recharts（2.15+ 或 3.x）与全部 Radix 包的 peer。
- 仓库 README.md 仅有标题，无包管理器说明；以 CI 工作流的 npm ci + package-lock.json 为准。
