# 绘集 · SUC 角色制作流程

本仓库用于收录 SUC 系列角色的原始立绘、换装立绘与无字透明表情库，并自动发布至 GitHub Pages（`https://gesk360.github.io/SUC-art/`）。

## 收到图片

- 先确认工作目录、分支与远端。使用 Node.js 24，依赖缺失时执行 `npm ci`（Windows 下可用 `npm.cmd`）。
- 读取 `manifest.json` 和 `design.json`，识别角色、体型、脸型、发色、眼睛、标志配件和左右关系。既有角色沿用目录编号与显示名。
- 支持两种收录形态：
  1. **仅立绘模式**（`recipe.json` 中设置 `"portraitOnly": true`）：保留原始立绘 `master.*`，跳过表情母版与切图校验，直接纳入图集展示。
  2. **完整模式**（立绘 + 12 张无字透明表情）：移除 `portraitOnly`，提供 `atlas.png`（4×3）或 `A.png` + `B.png`（3×2+3×2），自动切出 12 张透明表情、方形与圆形头像及总览图。

## 制图与导入

1. 新建服装配方：`npm run new -- <id> <look> "显示名" "服装名" "主题" "外观" "服装细节"`。修改配方后运行 `npm run prompts -- <id> <look>`。
2. 放入定稿立绘：`npm run collect -- <id> <look> portrait "立绘文件"`，并自动生成 `refs/` 取景参考图。
3. 若制作表情：参考定稿立绘生成透明母版后，执行 `npm run collect -- <id> <look> expressions "母版.png"`（双六格依次传入两张）。
4. 若仅收录立绘：在 `recipe.json` 中加入 `"portraitOnly": true`，执行 `npm run make -- <id> <look>` 与 `npm run verify`。

## 交付

- 检查 `git status`，仅暂存本次成品、配方、提示词与生成的 `manifest.json`、`index.html`、`preview/`，不提交 `refs/`、草稿或敏感信息。
- 推送到 `origin/main` 后，GitHub Actions 会自动执行 `Publish gallery`，校验并部署至 `https://gesk360.github.io/SUC-art/`，可通过 `https://gesk360.github.io/SUC-art/version.json` 核对当前发布的提交版本。
