# 绘集 · SUC 角色立绘与表情库

[在线素材库](https://gesk360.github.io/SUC-art/) · [制作手册](docs/production.md) · [线上版本信息](https://gesk360.github.io/SUC-art/version.json)

收录 SUC 系列角色的原始立绘、后续换装与无字透明表情素材。每套服装独立建档，支持先收录原始立绘，后续按需补齐 12 张透明表情、方形/圆形头像与预览图。

![SUC 角色立绘总览](preview/portraits.png)

## 浏览素材

GitHub Pages 公开访问，无需登录。下载项目解压后双击 `index.html`，无需安装依赖即可离线浏览。上方可按角色、服装、主题、表情筛选，支持浅色、透明网格与深色预览底色切换。

点击图片放大预览，支持左右方向键切换、`Esc` 关闭。线上可保存 WebP 预览或跳转 GitHub 查看原图，本地可直接保存原文件。

| 角色 | 当前收录 | 目录 |
| --- | --- | --- |
| [Ako](https://gesk360.github.io/SUC-art/#role=Ako) | 原始立绘 | [characters/Ako/original/](characters/Ako/original/) |
| [Celes](https://gesk360.github.io/SUC-art/#role=Celes) | 原始立绘 | [characters/Celes/original/](characters/Celes/original/) |
| [Envy](https://gesk360.github.io/SUC-art/#role=Envy) | 原始立绘 | [characters/Envy/original/](characters/Envy/original/) |
| [Grenadia](https://gesk360.github.io/SUC-art/#role=Grenadia) | 原始立绘 | [characters/Grenadia/original/](characters/Grenadia/original/) |
| [Mil](https://gesk360.github.io/SUC-art/#role=Mil) | 原始立绘 | [characters/Mil/original/](characters/Mil/original/) |
| [Sera](https://gesk360.github.io/SUC-art/#role=Sera) | 原始立绘 | [characters/Sera/original/](characters/Sera/original/) |

## 后续扩充服装与表情

使用 Node.js 24（Windows 下若受执行策略限制，可将 `npm` 换为 `npm.cmd`）：

```powershell
npm ci
npm run new -- Ako spring "Ako" "春日风衣" "春季"
```

在 `characters/Ako/spring/` 中查看 `recipe.json` 与提示词，放入立绘定稿 `master.png` 后运行 `npm run prepareRefs -- Ako spring` 获取取景图，生成透明表情母版 `atlas.png` 后执行：

```powershell
npm run make -- Ako spring
npm run verify
```

如需为现有原始立绘补做表情包，只需生成透明母版后执行：

```powershell
npm run collect -- Ako original expressions "十二格母版.png"
```

## 目录与维护

| 路径 | 用途 |
| --- | --- |
| [characters/](characters/) | 角色素材目录，按角色编号、服装编号分层，含配方、提示词、原图与 `output.json` |
| [design.json](design.json) | 默认表情顺序、默认展示服装与 GitHub 仓库地址 |
| [manifest.json](manifest.json) | 程序汇总的角色与文件索引 |
| [tools/](tools/) | 配方、切图、校验、预览和静态网站导出工具 |
| [preview/](preview/) | [全部立绘总览](preview/portraits.png) |

`npm run gallery` 刷新索引与离线页面，`npm run make` 构建全部角色，`npm test` 运行独立单元测试，`npm run web` 导出静态站点到 `dist/`。每次推送到 `main` 后，[GitHub Actions](https://github.com/GESK360/SUC-art/actions/workflows/pages.yml) 自动校验素材并部署到 GitHub Pages。
