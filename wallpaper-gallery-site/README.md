# Wallpaper Gallery (Static)

一个可长期在线托管的静态网页示例（多语言 + 壁纸网格 + 一键下载）。

## 使用
1. 将你的壁纸放到 `images/` 目录，更新 `wallpapers.json` 里的 `src` 与标题。
2. 本地预览：直接双击 `index.html`。

## GitHub Pages 部署
1. 新建 GitHub 仓库（Public）。
2. 把本项目所有文件上传到仓库的 **main** 分支根目录。
3. 在仓库 Settings → Pages：
   - Source 选 `Deploy from a branch`
   - Branch 选 `main` / `/root`
   - 等待 1~3 分钟，访问分配的 URL（如 `https://<yourname>.github.io/<repo>`）

自定义域名：在仓库 `Settings → Pages → Custom domain` 里填你的域名，并在 DNS 添加 `CNAME` 到 `<yourname>.github.io`。可在项目根目录放置一个 `CNAME` 文件（内容是你的域名）。

## Vercel 部署
1. 访问 vercel.com，用 GitHub 登录并导入该仓库。
2. Vercel 会自动识别为**静态网站**，直接点击 Deploy。
3. 部署完成后可绑定自定义域名。

（可选）如果想强制静态部署，可保留 `vercel.json`：
```json
{ "cleanUrls": true, "trailingSlash": false }
```
