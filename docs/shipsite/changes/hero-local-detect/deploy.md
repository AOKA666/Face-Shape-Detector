# 部署记录：修复静态导出构建并重试 Preview（hero-local-detect）

- Change：首页顶部上传组件仍调用已删除的 /api/upload/init，改为本地检测
- Task：task_preview_repair（risk: low）；后续验证任务 task_707fc87b0b5b44258c9c 在 v16 基线复核
- 基准提交：407c14c319ee2e29558b96893d93d24a1cbfef0a（集成提交 266f1161b8be 之后的 shipsite/change-chg-8609e5cfb76944a1a62a-v16）

## 修复内容

平台报告 `next build` 未产出静态输出目录（server-rendered app）。修复：

- `next.config.mjs` 增加 `output: "export"`，使构建产出 `out/` 静态目录。
- 删除 `middleware.ts`（静态导出不支持 middleware；其中的大小写重定向与 /admin 鉴权随部署模型移除）。
- 删除 `app/api/geo/route.ts`、`app/api/leads/route.ts`（动态 API 路由与静态导出不兼容；leads 的 Supabase 持久化此前已被移除，hero 本地检测不依赖这两个接口）。
- `app/robots.txt/route.ts` 与 `app/sitemap.xml/route.tsx` 改为 `dynamic = "force-static"`，origin 改用构建期 `NEXT_PUBLIC_SITE_URL`。

## 构建结果（由运行时 / CI 填写）

- 状态：待运行时执行并回填（本文件不自行报告 check 结果）。v16 基线的 `shipsite-ci` 结论见 ci.md。

## Preview 部署状态（由平台回填）

- Ready URL：待回填。
- 验证范围：Preview 环境首页 hero 上传流程可用（上传照片后显示脸型概率、测量与建议，无「Upload failed」）。

## 部署后验证（引用 verification.md）

- 正式站 hero 上传照片后显示脸型概率、测量与建议，无「Upload failed」。
- Network 无 `/api/upload/init`、无 Supabase / 对象存储上传请求。
- 控制台无新增错误（静态导出后不再有 /api/leads 端点，若 hero 仍保留该可选 email 提交调用需确认其失败分支不产生报错）。
