# Aurora 作品集 · GitHub Pages 部署

此静态发布包为 `hxiaoxiao2026-del/portfoli_Aurora` 构建，使用 `/portfoli_Aurora/` 作为网站基础路径。项目详情页、媒体、字体和前端脚本均已包含。

## 上传和发布

1. 解压 ZIP。将现有 GitHub 仓库克隆到本地，再把解压后的所有内容复制到仓库根目录，包含隐藏文件 `.nojekyll`。仓库根目录应直接看到 `index.html`、`_next/` 和 `projects/`。
2. 使用 GitHub Desktop 提交到 `main`，然后点击 **Push origin**。GitHub 网页上传每批最多 100 个文件，整个站点使用 GitHub Desktop 提交更方便。
3. 在 GitHub 仓库打开 **Settings → Pages**。将发布来源设为 **Deploy from a branch**，选择 **main** 和 **/(root)**，然后保存。
4. 发布成功后访问 [Aurora 作品集](https://hxiaoxiao2026-del.github.io/portfoli_Aurora/)。

`.nojekyll` 让 GitHub Pages 直接发布静态文件，同时保留 `_next/` 中的脚本和样式。在 Finder 中按 **Command + Shift + .** 可显示隐藏文件。

[GitHub Pages 发布设置](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [GitHub 文件上传限制](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository)
