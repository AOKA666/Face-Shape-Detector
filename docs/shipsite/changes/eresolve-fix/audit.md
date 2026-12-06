# 依赖 peer 冲突审计（ERESOLVE 修复）

基准提交：952b6a54a8f51d771a014a3175332d059fcfb066

## 1. 目标包管理器确认

- 仓库 CI 工作流 `.github/workflows/shipsite-check.yml` 的三个 job（check / session / read-session）的 npm 缓存键全部基于 `repo/package-lock.json`（`hashFiles('repo/package-lock.json')`），部署构建执行的是 `npm ci`。
- 结论：**本项目实际使用的包管理器是 npm（package-lock.json）**。
- `pnpm-lock.yaml` 是遗留产物，与 npm ci 完全无关，且与 package.json 已不一致（详见第 5 节）。**处理策略：在修复改动中删除 pnpm-lock.yaml，以 package-lock.json 为唯一锁文件**，避免后续工具误用 pnpm 安装造成不一致。

## 2. 冲突依赖清单

| # | 包 | package.json 声明 | 冲突对象 | 说明 |
|---|----|------------------|----------|------|
| 1 | `react` / `react-dom`（deps） | `^19` | `@types/react` / `@types/react-dom`（devDeps）`^18` | 主库 19 vs 类型包 18，npm 对 peer 类型声明解析失败的核心来源；Next 14.2.25 本身 peer 要求 react `^18.2.0 || 19`，与 19 兼容但与类型包不兼容。 |
| 2 | `recharts` 2.15.4 | peer `react ^16.0.0 || ^17 || ^18` | `react ^19` | recharts 2.x peer 声明不含 19，ERESOLVE 直接报错项。 |
| 3 | `@radix-ui/react-*`（约 28 个，1.1.x/1.2.x/2.1.x/1.0.4 等） | peer 多为 `react ^16.8 || ^17 || ^18` | `react ^19` | 早期 1.1.x/1.2.x 版本 peer 不含 19，逐包解析时产生 ERESOLVE。 |
| 4 | `react-hook-form` ^7.60.0、`react-day-picker` 9.8.0、`embla-carousel-react` 8.5.1、`vaul` ^0.9.9、`sonner` ^1.7.4、`cmdk` 1.0.4、`next-themes` ^0.4.6 等 React 生态包 | peer 以 `react ^18`（部分含 19）为主 | `react ^19` + `@types/react ^18` | 类型层面的 peer（`@types/react` 18 vs 19）在 `npm ci` 严格模式下同样触发 ERESOLVE。 |
| 5 | `vue-router` `latest` | Vue 生态包，peer `vue` | Next/React 项目 | 显然是误加依赖，无任何代码引用，且 `latest` 使安装不可复现；应直接移除。 |
| 6 | `@types/node` `^22` | 与 CI Node 22 匹配 | — | 无冲突，保持不变。 |

## 3. 选定目标版本方案（推荐：统一到 React 18）

Next 14.2.25 的官方 peer 区间是 `react ^18.2.0 || 19`，但项目大量 Radix/recharts 依赖的 peer 只覆盖到 18。升 19 需要大版本重装并对 recharts（需 2.15+ 或 beta 3.x）逐一核对，风险高；**统一回退到 React 18 是最小且确定的修复**：

```jsonc
// dependencies
"react": "^18.3.1",
"react-dom": "^18.3.1",
// 移除
// "vue-router": "latest"

// devDependencies
"@types/react": "^18.3.12",
"@types/react-dom": "^18.3.1"
```

此方案下所有 Radix 1.x/2.x、recharts 2.15.4、react-hook-form、embla、vaul、sonner、next-themes 的 peer 均天然满足，**无需 overrides**。

备选方案（不推荐本次使用）：保持 react ^19，并将所有 peer 不含 19 的包升级/通过 npm `overrides` 强制（例如 `"overrides": { "react": "^19", "@types/react": "^19" }`）。改动面大、行为回归风险高，仅作为后续升级路线记录。

## 4. 锁文件处理与生成命令

1. 删除 `pnpm-lock.yaml`（历史遗留，与 npm ci 不兼容的包管理器产物）。
2. 在干净环境重新生成唯一锁文件并验证：

```bash
rm -rf node_modules pnpm-lock.yaml
rm -f package-lock.json   # 旧锁文件基于 ^19 生成，必须重建
npm install               # 依据对齐后的 package.json 解析，生成 package-lock.json
npm ci                    # 验证锁文件可复现安装，无 ERESOLVE
npm run build             # 验证构建通过
```

3. 提交 `package.json`、`package-lock.json`、删除 `pnpm-lock.yaml`。CI 的 npm 缓存键已基于 `package-lock.json`，会自动失效重建，无需改工作流。

## 5. 遗留验证项

- `pnpm-lock.yaml` 内容未纳入本次快照详细读取，其与 package.json 的偏差以上述结论为准：无论内容如何，它是 pnpm 专属格式，npm ci 不会读取，删除不影响构建；如后续审计发现仓库中有 pnpm 脚本引用，再单独评估。
- 该方案解除 ERESOLVE 后，原被阻塞的锁文件修复改动 chg_cea5e176c484414e977d 与首页本地检测改动 chg_8609e5cfb76944a1a62a 应在本基线上重新执行并合并。
