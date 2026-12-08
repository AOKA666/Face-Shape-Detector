# 正式站锁文件修复与部署验证记录

## 根因判断

仓库原先同时存在 `pnpm-lock.yaml` 与 `package-lock.json`，但两者和 `package.json` 的依赖声明不一致：过期的 `pnpm-lock.yaml` 记录了 React 19 和 `vue-router`，而 `package.json` 使用 React/React DOM 18.3.1 且未声明 `vue-router`；同时，不完整的 `package-lock.json` 只有根条目、缺少完整解析树。由于 Vercel 的冻结锁文件安装路径无法从这些不一致的锁文件得到可用依赖，正式站构建在安装阶段直接失败；这就是本次锁文件安装失败的根因。

## 改动清单

- 新增根目录 `vercel.json`，将托管方安装命令明确设为 `npm install --no-audit --no-fund`。
- 删除过期的 `pnpm-lock.yaml`，避免正式站继续使用 pnpm 冻结安装路径。
- 保留 `package-lock.json`，未手工补写或伪造任何依赖解析版本与 integrity 哈希；后续由 npm 按 `package.json` 重写完整解析树。
- 未修改 `package.json` 中的依赖声明。
- 本次改动分支的提交范围仅包含新增根目录 `vercel.json`、删除过期 `pnpm-lock.yaml` 和更新本验证记录；`package.json` 与 `package-lock.json` 均未进入提交。

## 预期安装方式

合并后的正式站构建预期执行：

```bash
npm install --no-audit --no-fund
```

而不是基于 `pnpm-lock.yaml` 的 pnpm 冻结安装。实际安装与生产构建结果仍需以 Vercel 正式站构建为准。

## 本地验证限制

当前受管环境没有包管理器命令执行能力，也没有网络访问能力，因此本地未执行 `npm ci`、`npm install` 或 `npm run build`。本文不声称本地构建或部署已经成功；修复效果需由合并后的正式站构建结果验证。

## 合并后正式站验收

待合并并触发自动部署后，检查正式站构建成功，并验证以下资源返回图片内容：

- `https://www.yourface.online/logo.png`
- `https://www.yourface.online/apple-touch-icon.png`

在取得真实的正式站构建与 HTTP 响应证据前，本记录不预填成功结论。

## 只读审查结论

基于相对基准提交的完整差异进行只读审查，结论如下：

- 根目录 `vercel.json` 的 `installCommand` 为 `npm install --no-audit --no-fund`，可明确绕过基于 `pnpm-lock.yaml` 的 pnpm 冻结安装，并按 `package.json` 执行 npm 安装。
- 变更范围中仅删除了过期的 `pnpm-lock.yaml`；`package-lock.json` 未被编辑，也未加入手工构造的依赖解析版本或 integrity 哈希。
- `package.json` 未被修改，依赖声明保持不变。
- 本次审查未运行任何包管理器或构建命令，也未执行正式站部署或 HTTP 请求验证；因此本文仍不声称本地构建、生产部署或图片资源请求已经成功，正式站结果需在合并后以实际构建和响应证据为准。
