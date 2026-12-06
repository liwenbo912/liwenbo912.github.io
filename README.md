# Wenbo Li 的学术主页

本站是可直接部署到 GitHub Pages 的静态网站，使用浏览器即可完成首次发布。个人主页的目标地址为 [liwenbo912.github.io](https://liwenbo912.github.io/)。

## 1. 创建 GitHub 仓库

登录 GitHub，打开[新建仓库页面](https://github.com/new)。

| 字段 | 填写内容 |
| --- | --- |
| Owner | `liwenbo912` |
| Repository name | `liwenbo912.github.io` |
| Visibility | `Public` |
| Add README | 关闭，本地已有 README |
| .gitignore 和 License | 保留默认值，本地已有 .gitignore |

点击 **Create repository**。如果该账号已有同名个人主页仓库，先打开它确认当前托管的内容，再决定如何合并。[GitHub Pages 官方快速入门](https://docs.github.com/en/pages/quickstart)

## 2. 上传文件

在新仓库的 **Quick setup** 中点 **uploading an existing file**。已有文件的仓库从 **Code → Add file → Upload files** 进入。[GitHub 文件上传说明](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository)

打开本地的 `academic homepage` 文件夹，选中下面这八个文件和整个 `assets` 文件夹，一起拖到上传区。上传完成后，仓库首页应直接显示 `index.html`。

```text
liwenbo912.github.io/
├── index.html
├── publications.html
├── cv.html
├── style.css
├── main.js
├── .nojekyll
├── .gitignore
├── README.md
└── assets/
    ├── monogram.svg
    ├── robo-emg.webp
    └── profile/
        ├── wenbo-li.jpg
        └── Wenbo_Li_Resume.pdf
```

`source-materials/` 是本地素材库，保存原始大头照、早期插画和字体。网页上传时只选择上面列出的内容。使用 Git 提交时，仓库的 `.gitignore` 会自动排除这个素材库。头像和简历 PDF 位于公开发布的 `assets/profile/` 中。

在提交说明填 `Publish academic homepage`，点击 **Commit changes**，提交到 `main`。检查文件列表是否与上面的结构一致。如果浏览器遗漏了 `.nojekyll`，可通过 **Add file → Create new file** 创建同名空文件并提交。

## 3. 启用 GitHub Pages

1. 在仓库中打开 **Settings**，从左侧选择 **Pages**。
2. 在 **Build and deployment → Source** 下选择 **Deploy from a branch**。
3. 将 **Branch** 设为 **main**，目录选 **/(root)**，点击 **Save**。如果分支列表为空，先完成上一节的首次提交。若仓库的默认分支另有名称，选择实际存放网页文件的分支。
4. 打开 **Actions**，查看本次 Pages 部署。成功后回到 **Settings → Pages**，点击 **Visit site**。GitHub 提示提交后可能需要最多约十分钟才能看到更新。[发布源设置](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [发布时间说明](https://docs.github.com/en/pages/quickstart)

上线后打开首页，点击 **Publications** 和 **CV**，确认论文插图能显示，再点击头像下方的文档图标检查 PDF。

## 4. 后续更新

| 要更新的内容 | 编辑或替换的文件 |
| --- | --- |
| 个人简介、研究兴趣、社交链接、精选论文、新闻、经历和项目 | `index.html` |
| 论文列表、作者和 BibTeX | `publications.html` |
| 网页版 CV 的教育、奖项、技能 | `cv.html` |
| 可打开的 PDF 简历 | `assets/profile/Wenbo_Li_Resume.pdf` |
| 主页头像及点击后打开的大图 | `assets/profile/wenbo-li.jpg` |
| 首页与论文页共用的 Robo-EMG 插图 | `assets/robo-emg.webp` |

在本地编辑后，双击 `index.html` 预览。确认效果后，进入 GitHub 仓库对应目录，选择 **Add file → Upload files**，上传改好的同名文件并提交到发布分支。例如更新简历时，先进入 **assets → profile**，再上传新版 PDF。Pages 会在提交后自动发布。网页版 CV 与 PDF 分别维护。论文同时出现在首页和论文页时，两处都更新。

若首页显示 404，先检查 **Actions** 的部署结果，再确认发布分支的根目录有 `index.html`。若只有图片或 PDF 打不开，对照上面的文件树核对目录和大小写。

页面风格参考 [PRISM 演示站](https://prism-demo.pages.dev/)，论文插图来自 [Robo-EMG 原文图 1(a)](https://arxiv.org/html/2611.39508v1#S1.F1)。
