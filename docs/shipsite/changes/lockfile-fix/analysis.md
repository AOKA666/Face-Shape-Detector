# 分析：package-lock.json 缺失与 npm ci 失败（lockfile-fix）

- 基线提交：4e618034aa4f4cba29c23e805e1b98ff29297687
- 任务：task_539e233b7e754b1e9aa6（生成与 package.json 一致的 package-lock.json，risk: low）

## 1. 根因

- 仓库索引包含 `package-lock.json` 与 `pnpm-lock.yaml`，但本次快照未加载两者内容；DevLoop 在工作副本准备阶段执行 `npm ci` 报 EUSAGE，即 lockfile 缺失、无效或与 package.json 不同步。
- `pnpm-lock.yaml` 是历史遗留（此前流水线使用 pnpm），npm ci 不读取它，构成本次失败无关项；不在本任务可写范围，不改不删。

## 2. 修复方式与约束

修复必须由真实 npm 环境生成锁文件，不能手写或凭空构造：

```bash
npm install --package-lock-only   # 仅解析依赖并生成/重写 package-lock.json
npm ci                            # 验证一致性（通过 = 与 package.json 一致）
npm run build                     # next build
```

- 锁文件每条依赖都带 registry 解析版本与 sha512 integrity；伪造哈希会导致 EINTEGRITY，伪造版本树会导致 EUSAGE。因此 package-lock.json 的产物必须来自上述命令的真实输出。
- 不修改 package.json 的依赖范围。
- 注意 package.json 中有两处非常规声明，生成时留意解析结果：
  - `"vue-router": "latest"` —— 非确定性范围，解析到当时的最新版并写入锁文件后才变为确定；建议后续改回固定版本（超出本任务范围）。
  - `react`/`react-dom` 为 `^19` 而 `@types/react`/`@types/react-dom` 为 `^18`/`^18` —— 类型与运行时主版本不一致，`npm ci` 本身不会失败（next.config.mjs 已 `ignoreBuildErrors: true`），但属于潜在隐患，仅在此记录。

## 3. 环境适配

- `.github/workflows/shipsite-check.yml` 的 npm 缓存与站点缓存 key 均 hash `repo/package-lock.json`，锁文件更新后缓存 key 自动失效并重建，无需改工作流。
- `.gitignore` 逐行核对无任何 `package-lock` / `*.lock` 忽略规则，新锁文件可正常提交。
- lockfileVersion 兼容性：CI/会话使用 Node 22（npm 10+），支持 lockfileVersion 3，直接采用 npm 默认输出即可。

## 4. 验收对应

| 验收项 | 状态 |
| --- | --- |
| package-lock.json 与 package.json 一致 | 待运行时执行 `npm install --package-lock-only` 后由 `npm ci` 裁决（npm ci 通过即一致） |
| DevLoop 准备阶段 npm ci 成功 | 待新锁文件合入后复验 |
| 预览构建并部署成功 | 待复验 |
| npm run build 成功 | 由 required check（shipsite-check）记录，本文件不自报 |
| 验证记录在 docs/shipsite/changes/lockfile-fix/ | 本文件 + 既有 verification.md（其 R1/R2/R3 槽位待回填） |
