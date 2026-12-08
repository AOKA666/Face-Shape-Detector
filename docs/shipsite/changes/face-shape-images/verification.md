# 首页脸型图片与本地检测回归验证

## 验证范围

本次验证覆盖首页 `Common Face Shapes` 区块的六张脸型插图，以及首页上传照片后的浏览器端脸型检测流程。

- 组件：`components/face-shapes-explained.tsx`
- 页面：`app/page.tsx`
- 检测入口：`components/hero.tsx`
- 检测实现：`lib/face-detect/**`
- 静态导出配置：`next.config.mjs`（`output: "export"`）
- 公开资源目录：`public/images/faces-shape/`
- 静态导出目录：`out/`

## 源码与资源基线核对

源码快照中已核对到以下映射，组件使用 `/images/faces-shape/${shape.slug}.webp` 生成公开 URL，且 `next.config.mjs` 启用了静态导出并关闭图片优化，因此浏览器应直接请求公开资源路径。

| 脸型 | 源文件 | 预期公开 URL | 预期导出文件 |
| --- | --- | --- | --- |
| Oval | `public/images/faces-shape/oval-face-shape.webp` | `/images/faces-shape/oval-face-shape.webp` | `out/images/faces-shape/oval-face-shape.webp` |
| Round | `public/images/faces-shape/round-face-shape.webp` | `/images/faces-shape/round-face-shape.webp` | `out/images/faces-shape/round-face-shape.webp` |
| Heart | `public/images/faces-shape/heart-face-shape.webp` | `/images/faces-shape/heart-face-shape.webp` | `out/images/faces-shape/heart-face-shape.webp` |
| Diamond | `public/images/faces-shape/diamond-face-shape.webp` | `/images/faces-shape/diamond-face-shape.webp` | `out/images/faces-shape/diamond-face-shape.webp` |
| Square | `public/images/faces-shape/square-face-shape.webp` | `/images/faces-shape/square-face-shape.webp` | `out/images/faces-shape/square-face-shape.webp` |
| Oblong | `public/images/faces-shape/oblong-face-shape.webp` | `/images/faces-shape/oblong-face-shape.webp` | `out/images/faces-shape/oblong-face-shape.webp` |

仓库快照中的六个文件均具有 `RIFF....WEBP` 容器签名；实际构建后仍须以导出产物和 HTTP 响应头为准完成最终验证。

## 可复现验证步骤

### 1. 构建与静态导出

在仓库根目录执行：

```bash
npm run build
```

预期：命令以成功状态结束，Next.js 生成静态导出目录 `out/`，且首页静态文件存在（例如 `out/index.html`）。

### 2. 六个 WebP 资源及内容类型

执行以下检查：

```bash
set -eu
for name in oval round heart diamond square oblong; do
  source="public/images/faces-shape/${name}-face-shape.webp"
  exported="out/images/faces-shape/${name}-face-shape.webp"
  test -s "$source"
  test -s "$exported"
  test "$(file --brief --mime-type "$exported")" = "image/webp"
done

find out/images/faces-shape -maxdepth 1 -type f -name '*-face-shape.webp' -print | sort
```

预期清单恰好包含以下六个导出文件，并且每个命令报告的内容类型均为 `image/webp`：

```text
out/images/faces-shape/diamond-face-shape.webp
out/images/faces-shape/heart-face-shape.webp
out/images/faces-shape/oblong-face-shape.webp
out/images/faces-shape/oval-face-shape.webp
out/images/faces-shape/round-face-shape.webp
out/images/faces-shape/square-face-shape.webp
```

如通过静态服务器检查公开 URL，可对每个路径确认 HTTP 状态为 `200` 且 `Content-Type` 为 `image/webp`：

```text
GET /images/faces-shape/oval-face-shape.webp
GET /images/faces-shape/round-face-shape.webp
GET /images/faces-shape/heart-face-shape.webp
GET /images/faces-shape/diamond-face-shape.webp
GET /images/faces-shape/square-face-shape.webp
GET /images/faces-shape/oblong-face-shape.webp
```

### 3. 首页图片加载检查

1. 打开构建后的首页并清除浏览器缓存。
2. 在 Network 面板过滤 `faces-shape`。
3. 定位 `Common Face Shapes` 区块，确认六个公开 URL 请求均为 `200`，响应类型为 `image/webp`，且没有失败请求。
4. 对六张图片分别确认 `naturalWidth > 0`、`naturalHeight > 0`，并检查页面中不存在破图图标。
5. 确认组件仍为六个不同 `slug`，没有重复资源或拼写不匹配。

### 4. 首页本地上传检测回归

1. 选择一张清晰、正面、仅包含单张人脸的本地测试照片。
2. 确认点击 `Choose a photo` 后先显示本地预览和 `Detecting your face shape locally… loading the model on first use.` 状态。
3. 等待检测完成，确认页面显示检测到的脸型、形状概率、面部测量数据以及 haircuts/beards/glasses 建议。
4. 点击 `Analyze another photo`，确认上传控件恢复且可以再次检测。
5. 在 Network 面板确认模型运行时和模型文件仍从既定 MediaPipe 资源位置加载；确认所选照片没有被上传到站点 API、Supabase、COS 或其它服务端端点，请求 URL 或请求体中不包含用户照片内容。
6. 对 `lib/face-detect` 执行静态复核，确认没有携带照片内容的网络调用：

```bash
grep -RInE 'fetch[[:space:]]*\(|XMLHttpRequest|sendBeacon|axios|supabase|FormData' lib/face-detect --include='*.ts'
```

预期无匹配。`lib/face-detect/detect.ts` 仅接受浏览器内的 `Blob`/`File` 或 `data:`/`blob:` URL，并明确拒绝远程 `http(s)` 图片 URL；`lib/face-detect/engine.ts` 的网络流量仅用于加载 MediaPipe JS/WASM 与模型文件。

## 运行时结果记录

以下项目由仓库 CI 或受控运行时执行并回填，避免把源码审查误写成已经完成的动态验证：

| 检查项 | 预期 | 运行时结果 |
| --- | --- | --- |
| `npm run build` | 成功并生成 `out/` | 待运行时记录 |
| 六个导出 WebP 文件存在且非空 | 六项全部通过 | 待运行时记录 |
| 六个导出 WebP 的 MIME 类型 | 均为 `image/webp` | 待运行时记录 |
| 六个公开 URL | 均为 `200` 且内容类型为 `image/webp` | 待运行时记录 |
| 首页六张图片加载状态 | `naturalWidth/naturalHeight > 0`，无失败图片请求 | 待运行时记录 |
| 本地上传检测 | 显示预览并完成形状结果展示 | 待运行时记录 |
| 隐私与上传依赖检查 | 无照片上传请求，检测仍在浏览器执行 | 待运行时记录 |

## 残余风险

- MediaPipe 运行时默认依赖 jsDelivr 与 Google Storage；离线或这些 CDN 不可达时，检测可能显示资产加载失败，但不会改变照片不离开浏览器的设计。
- 本地模型回退依赖 `/models` 资源；当前可读快照未包含该目录的完整清单，因此自托管离线能力需由部署环境另行确认。
- 本验证文档不声称构建、浏览器或网络检查已经执行；最终结论应以受控运行时的实际结果为准。
