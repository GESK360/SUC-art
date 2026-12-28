# SUC-art 角色立绘与表情制作手册

本手册说明如何在本仓库中维护角色原始立绘，以及后续如何为角色扩充新服装与 12 张无字透明表情包。

## 配方字段说明

每套服装独立存放在 `characters/<角色编号>/<服装编号>/recipe.json`：

| 字段 | 说明 | 示例 |
| --- | --- | --- |
| `role` | 在筛选器与卡片上显示的角色名 | `Ako` |
| `outfit` | 服装筛选名 | `原始立绘` / `春日风衣` |
| `theme` | 主题或系列名（`春季`/`夏季`/`秋季`/`冬季` 自动归入四季系列） | `原版` / `春季` |
| `identity` | 跨服装保持不变的外观特征（发色、瞳色、头饰、双角、翅膀、耳朵等） | `蓝色短发、粉紫眼、双角` |
| `clothes` | 当前服装的样式、配色与细节描述 | `深蓝斗篷、束腰高叉装、短靴` |
| `style` | 画风与光影约束 | `细致的日系动画立绘，干净描线，清晰的赛璐璐光影` |
| `portrait` | 主立绘文件名，支持 `master.png`/`master.jpeg`/`master.jpg`/`master.webp` | `master.png` |
| `portraitOnly` | 可选布尔值；为 `true` 时仅收录立绘，暂不要求表情母版 | `true` |
| `layout` / `size` | 表情母版排版（`4x3` 或 `3x2+3x2`）与导出边长（`768` 或 `1024`） | `4x3` / `768` |
| `emotions` | 12 个不重复表情名，第一格用于生成方形/圆形头像 | `常态` 等 12 项 |

## 常用命令

使用 Node.js 24（Windows PowerShell 如遇 `npm.ps1` 策略提示，使用 `npm.cmd`）：

```powershell
# 安装依赖
npm ci

# 创建新服装配方并生成提示词
npm run new -- Ako spring "Ako" "春日风衣" "春季"

# 修改 recipe.json 后重新生成提示词
npm run prompts -- Ako spring

# 导入立绘并生成全身/上半身参考图（refs/ 不提交）
npm run collect -- Ako spring portrait "path/to/master.png"

# 导入 12 格（或双 6 格）透明表情母版，自动切图、生成头像、刷新首页并校验
npm run collect -- Ako spring expressions "path/to/atlas.png"

# 重建图集索引与预览
npm run gallery

# 全量校验素材与前端脚本
npm run verify

# 导出 GitHub Pages 静态目录 dist/
npm run web

# 运行隔离环境单元测试
npm test
```

## 为已有原始立绘补齐表情包

现有十一位角色的原版与分集造型均已配齐表情。分集配方使用 `number` 和 `title` 记录期号和标题，例如 `14A` 和「电梯埋雷 · 老员工」。

如果今后新增的立绘目录配置了 `"portraitOnly": true`，后续制作好透明表情母版后，直接运行：

```powershell
npm run prepareRefs -- Ako original
# 使用 refs/full.png 与 refs/upper.png 配合 atlas.txt 生成透明母版 atlas.png
npm run collect -- Ako original expressions "path/to/atlas.png"
```

`collect` 会自动移除 `portraitOnly` 标记、完成切图与头像生成，并更新 `manifest.json`、`index.html` 与 `preview/`。推送到 `main` 分支后，GitHub Actions 会自动校验并更新线上站点。
