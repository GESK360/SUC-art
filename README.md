# 绘集 · SUC 角色立绘与表情库

[在线素材库](https://gesk360.github.io/SUC-art/) · [制作手册](docs/production.md) · [线上版本信息](https://gesk360.github.io/SUC-art/version.json)

十一位 SUC 角色各有原版和 8 套「喵了个猫」分集造型，共 99 张立绘、1,188 张无字透明表情和 198 张头像。每套均含 12 张 768 × 768 的表情、方形和圆形头像。

![SUC 角色立绘总览](preview/portraits.png)

## 浏览素材

GitHub Pages 公开访问，无需登录。下载项目解压后双击 `index.html`，无需安装依赖即可离线浏览。上方可按角色、服装、主题、表情筛选，支持浅色、透明网格与深色预览底色切换。

点击图片放大预览，支持左右方向键切换、`Esc` 关闭。线上可保存 WebP 预览或跳转 GitHub 查看原图，本地可直接保存原文件。

| 角色 | 当前收录 | 目录 |
| --- | --- | --- |
| [Ako](https://gesk360.github.io/SUC-art/#role=Ako) | 原版及 [8 套分集换装](https://gesk360.github.io/SUC-art/#role=Ako&theme=@episodes) | [characters/Ako/](characters/Ako/) |
| [Celes](https://gesk360.github.io/SUC-art/#role=Celes) | 原版及 [8 套分集换装](https://gesk360.github.io/SUC-art/#role=Celes&theme=@episodes) | [characters/Celes/](characters/Celes/) |
| [Delilah](https://gesk360.github.io/SUC-art/#role=Delilah) | 原版及 [8 套分集换装](https://gesk360.github.io/SUC-art/#role=Delilah&theme=@episodes) | [characters/Delilah/](characters/Delilah/) |
| [Elby](https://gesk360.github.io/SUC-art/#role=Elby) | 原版及 [8 套分集换装](https://gesk360.github.io/SUC-art/#role=Elby&theme=@episodes) | [characters/Elby/](characters/Elby/) |
| [Envy](https://gesk360.github.io/SUC-art/#role=Envy) | 原版及 [8 套分集换装](https://gesk360.github.io/SUC-art/#role=Envy&theme=@episodes) | [characters/Envy/](characters/Envy/) |
| [Grenadia](https://gesk360.github.io/SUC-art/#role=Grenadia) | 原版及 [8 套分集换装](https://gesk360.github.io/SUC-art/#role=Grenadia&theme=@episodes) | [characters/Grenadia/](characters/Grenadia/) |
| [Livia](https://gesk360.github.io/SUC-art/#role=Livia) | 原版及 [8 套分集换装](https://gesk360.github.io/SUC-art/#role=Livia&theme=@episodes) | [characters/Livia/](characters/Livia/) |
| [Mil](https://gesk360.github.io/SUC-art/#role=Mil) | 原版及 [8 套分集换装](https://gesk360.github.io/SUC-art/#role=Mil&theme=@episodes) | [characters/Mil/](characters/Mil/) |
| [Salome](https://gesk360.github.io/SUC-art/#role=Salome) | 原版及 [8 套分集换装](https://gesk360.github.io/SUC-art/#role=Salome&theme=@episodes) | [characters/Salome/](characters/Salome/) |
| [Sera](https://gesk360.github.io/SUC-art/#role=Sera) | 原版及 [8 套分集换装](https://gesk360.github.io/SUC-art/#role=Sera&theme=@episodes) | [characters/Sera/](characters/Sera/) |
| [Youzi](https://gesk360.github.io/SUC-art/#role=Youzi) | 原版及 [8 套分集换装](https://gesk360.github.io/SUC-art/#role=Youzi&theme=@episodes) | [characters/Youzi/](characters/Youzi/) |

## 喵了个猫分集

[全部换装](https://gesk360.github.io/SUC-art/#theme=@episodes) · [全部表情总览](preview/expressions.png)

- [10 纸上谈兵 · 指挥官制服](https://gesk360.github.io/SUC-art/#theme=@ep-10)
- [11 回旋镖大作战 · 运动风衣](https://gesk360.github.io/SUC-art/#theme=@ep-11)
- [12 回旋镖团队赛 · 战队制服](https://gesk360.github.io/SUC-art/#theme=@ep-12)
- [13 训练 AI 踢足球 · 足球队服](https://gesk360.github.io/SUC-art/#theme=@ep-13)
- [14A 电梯埋雷 · 老员工 · 格子衫](https://gesk360.github.io/SUC-art/#theme=@ep-14A)
- [14B 电梯埋雷 · 新人 · 西装](https://gesk360.github.io/SUC-art/#theme=@ep-14B)
- [15 武林大会 · 武侠服](https://gesk360.github.io/SUC-art/#theme=@ep-15)
- [SP 名将杀 · 特别篇 · 武将装](https://gesk360.github.io/SUC-art/#theme=@ep-SP)

第 14 期的[电梯埋雷](https://gesk360.github.io/SUC-art/#theme=@ep-14)可以同时查看老员工和新人。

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

## 目录与维护

| 路径 | 用途 |
| --- | --- |
| [characters/](characters/) | 角色素材目录，按角色编号、服装编号分层，含配方、提示词、原图与 `output.json` |
| [design.json](design.json) | 默认表情顺序、默认展示服装与 GitHub 仓库地址 |
| [manifest.json](manifest.json) | 程序汇总的角色与文件索引 |
| [tools/](tools/) | 配方、切图、校验、预览和静态网站导出工具 |
| [preview/](preview/) | [全部立绘总览](preview/portraits.png) |

`npm run gallery` 刷新索引与离线页面，`npm run make` 构建全部角色，`npm test` 运行独立单元测试，`npm run web` 导出静态站点到 `dist/`。每次推送到 `main` 后，[GitHub Actions](https://github.com/GESK360/SUC-art/actions/workflows/pages.yml) 自动校验素材并部署到 GitHub Pages。
