# 《社会民主主义：架空历史》简体中文一键汉化补丁

> 原作：**Social Democracy: An Alternate History**（by Autumn Chen）  
> 原作开源仓库：[aucchen/social_democracy_alternate_history](https://github.com/aucchen/social_democracy_alternate_history)

---

## 补丁特点

- **全量文本汉化**：完整汉化全游戏 **1,141** 个场景、**3,671** 条剧情与事件文本、**8** 组状态刻度（`qdisplays`）、资料馆统计图表、选举结果表头与选项界面。
- **内置三语自由切换**：默认进入**简体中文**，可在游戏右上角 **选项（Options）** 中随时切换回 **English** 或 **Deutsch**。
- **零侵入 & 存档完全兼容**：保留原版游戏逻辑与存档前缀（`SocialDemocracyAnAlternateHistory`），**兼容原有存档、Steam 成就与 Steam 云存档**。
- **魏玛报刊典藏排版（v1.1.0）**：针对简体中文重构双栏魏玛报刊典藏版式，启用现代等宽数字（修复 Georgia 衬线旧体数字显示问题）、楷体引文框与 `2em` 正文首行缩进；左侧状态栏重构为政党色彩标签、派系能力卡片与选民分组卡片；完善浅色/暗夜深色双主题与选项/存档弹窗排版。
- **零外部依赖一键安装**：补丁包基于 Windows 自带 PowerShell + .NET 编写的 ASAR 注入脚本，无需安装 Python 或 Node.js，不会夹带原版音乐与图片素材。

---

## 使用方法（Windows Steam 版）

1. 前往本仓库右侧 [**Releases**](https://github.com/Beatrice-III/social-democracy-zh-cn/releases) 下载最新压缩包 `SocialDemocracy-ZH-CN-v1.1.0.zip`。
2. 将压缩包完整解压到任意文件夹（**请先退出正在运行的游戏**）。
3. 双击运行 **`一键汉化.bat`**：
   - 脚本会自动通过 Steam 注册表与 `libraryfolders.vdf` 定位游戏目录；
   - 若自动检测未找到，也可**直接把游戏安装文件夹（`Social Democracy An Alternate History`）拖到 `一键汉化.bat` 图标上**，或按提示粘贴路径；
   - 首次安装会自动将原版 `resources\app.asar` 备份为 `resources\app.asar.bak`。
4. 看到“汉化完成”提示后，正常从 Steam 启动游戏即可。

---

## 还原原版

任选以下两种方式之一即可恢复英文原版：
- **方式一**：双击解压目录中的 **`一键还原原版.bat`**，脚本会自动用 `app.asar.bak` 还原原版；
- **方式二**：在 Steam 库中右键游戏 → **属性 → 已安装文件 → 验证游戏文件的完整性**。

---

## 目录结构说明

- `payload/`：5 个汉化与界面适配文件（`game-zh.json`、`zh-cn.js`、`index.html`、`preload.js`、`game.css`）
- `scripts/patch_asar.ps1`：零依赖纯 PowerShell / C# ASAR 无损解包与重构注入脚本
- `scripts/build_release.ps1`：一键打包发布压缩包脚本
- `一键汉化.bat` / `一键还原原版.bat`：Windows 双击启动入口
- `glossary.md`：魏玛共和国政党、人物与游戏机制译名统一表

---

## 开源协议与致谢

- 原作《Social Democracy: An Alternate History》由 **Autumn Chen** 以 **MIT License** 开源发布，详见 [LICENSE](LICENSE)。
- 本补丁仅分发汉化文本、简体中文界面适配脚本与安装工具，**不包含**原作受独立许可协议保护的音频与图像素材；欢迎在 Issues 中反馈错漏或译名建议。
