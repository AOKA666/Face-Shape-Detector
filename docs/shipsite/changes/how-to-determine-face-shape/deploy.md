# 部署阻塞记录：wrangler.toml D1 绑定缺少 database_id（how-to-determine-face-shape）

- Task：task_701af85de8f54f48bd5c（恢复 wrangler.toml D1 绑定的 database_id，risk: critical）
- 基线提交：1d5dcc87746a0cc24e9e466e3e4c8bc8a3cebbeb（默认分支头 6a3d5d7c6935，相对该基线文件无差异记录）
- 生产域名：www.yourface.online（host_git 部署，正式部署直接读取仓库配置）

## 现状（基线核对，未改动）

当前 `wrangler.toml` 的 `[[d1_databases]]` 绑定为 name-only 形式：

```toml
[[d1_databases]]
binding = "DB"
database_name = "face-shape-detector-events"
migrations_dir = "./migrations"
```

- `binding = "DB"`、`database_name = "face-shape-detector-events"`、`migrations_dir = "./migrations"`、`compatibility_date = "2024-11-01"`、`pages_build_output_dir = "./out"` 均与基线一致。
- 缺失字段：`database_id`（需为 face-shape-detector-events 库经线上核实的生产 database_id，不得使用预览 ID，不得保持 name-only 省略）。
- 本次未向 `wrangler.toml` 写入任何值；`next.config.mjs`、`vercel.json`、migrations 及任何应用代码/路由文件均未改动，未新增或删除任何绑定。

## 阻塞原因：缺少核实 database_id 所需的访问凭据

任务规定：只能写入「线上已验证的生产 database_id」，无法核实则不得写入猜测值。本次运行环境：

1. 无 Cloudflare API token / wrangler 登录凭据，无法调用 Cloudflare API 或 `wrangler d1 list` / `wrangler d1 info face-shape-detector-events --json` 获取真实 UUID。
2. 仓库内（README、docs/shipsite/changes/**、migrations、配置文件）没有任何记录该库 database_id 的历史文档或日志。
3. D1 database_id 是 UUID（形如 `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`），无法由 database_name 推导；写入编造的 UUID 会导致正式部署绑定到不存在的库而被拦下或部署失败。

因此在取得并核实真实 ID 之前，本次选择「不写入」而非「写错值」。

## Owner 恢复步骤（取得以下任一项后即可由后续任务补回该行）

1. Cloudflare Dashboard → Storage & Databases → D1 → `face-shape-detector-events` → 详情页复制 Database ID；或
2. 有 Cloudflare 凭据的环境执行：`wrangler d1 info face-shape-detector-events --json`，取 `uuid` 字段；或
3. Cloudflare Dashboard → Workers & Pages → 该 Pages 项目 → Settings → Bindings/Functions → D1，核对生产环境当前实际绑定指向的 database_id。

核对要求：ID 必须来自生产环境实际绑定（与预览环境区分），且 database_name 仍为 `face-shape-detector-events`。拿到后仅在现有 `[[d1_databases]]` 段内补一行 `database_id = "<已验证 UUID>"`，其余字段（binding、database_name、migrations_dir、compatibility_date、pages_build_output_dir、注释）保持原样，不新增绑定。

## 说明

- 本文件仅记录缺失的访问凭据与阻塞原因，不预填任何执行结果；wrangler.toml 的实际改动与部署验证由具备凭据的后续任务/运行时完成并记录。
- 在 database_id 补回并核实之前，正式部署合并预计仍会被平台以「数据库绑定缺少有效标识」拦截，这与本次改动无关，属存量阻塞。
