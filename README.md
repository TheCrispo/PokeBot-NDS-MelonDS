# PokéBot NDS for melonDS Lua

Unofficial fork of PokéBot NDS for melonDS Lua with English and Simplified Chinese (zh-Hans) UI switching.

适用于 melonDS Lua 的 PokéBot NDS 非官方分支，支持英文与简体中文（`zh-Hans`）界面切换。

[简体中文使用说明](README.zh-Hans.md)

## Features / 功能

| English | 简体中文 |
|---|---|
| Switch between English and Simplified Chinese from the navigation bar. | 在导航栏切换英文与简体中文。 |
| Remember the language selection in the browser. | 浏览器记住语言选择。 |
| Preserve unsaved task settings and YAML filters when switching languages. | 切换语言时保留未保存的任务设置与 YAML 条件。 |
| Localize settings, task options, dashboard labels, tooltips, and common notifications. | 汉化设置项、任务选项、状态标签、悬浮说明与常见通知。 |
| Use a sibling portable Node.js runtime with the Windows launcher. | Windows 启动器支持同级目录中的便携 Node.js。 |
| Include TheCrispo's D/P/Pt automation and melonDS Lua compatibility work. | 包含 TheCrispo 分支的钻石／珍珠／白金自动化与 melonDS Lua 适配。 |

The browser language setting controls the web interface. Game compatibility follows the underlying bot and emulator. YAML keys and Pokémon names in filters use the bot's existing English identifiers.

浏览器语言设置控制网页显示。游戏兼容情况取决于底层脚本与模拟器，YAML 字段和筛选条件中的宝可梦名称使用脚本原有的英文标识。

## Project lineage / 项目来源

| Project / 项目 | Contribution / 贡献 |
|---|---|
| [wyanido/pokebot-nds](https://github.com/wyanido/pokebot-nds) | Original PokéBot NDS / 原始 PokéBot NDS |
| [TheCrispo/PokeBot-NDS-MelonDS](https://github.com/TheCrispo/PokeBot-NDS-MelonDS) | D/P/Pt enhancements and melonDS Lua compatibility / D/P/Pt 增强与 melonDS Lua 适配 |
| This fork / 本分支 | English–Simplified Chinese UI switching and Chinese documentation / 中英文界面切换与中文说明 |

This fork starts from TheCrispo's commit `3be9604ac052835595b2511060e742a2d5de472b`. The inherited automation changes are documented in [MODIFICATIONS.md](MODIFICATIONS.md).

本分支基于 TheCrispo 的上述提交，继承的自动化改动记录见 [MODIFICATIONS.md](MODIFICATIONS.md)。

## Requirements / 运行环境

- Node.js with npm, installed on the system or available as a portable runtime. / Node.js 与 npm，可使用系统安装或便携环境。
- A Lua-enabled emulator compatible with this bot. / 支持本脚本的 Lua 模拟器。
- The corresponding game and a save prepared for the selected task. / 对应游戏，以及已准备好执行所选任务的存档。

The accompanying emulator is [TheCrispo/melonDS-PokeBot-Lua](https://github.com/TheCrispo/melonDS-PokeBot-Lua). The local dashboard environment has been checked with Node.js 24.19.0 and npm 11.17.0.

配套模拟器为上述 melonDS Lua 构建。本地面板环境已使用 Node.js 24.19.0 和 npm 11.17.0 检查。

## Getting started / 开始使用

Clone or download this repository and extract the whole project into a folder. Then start the dashboard and load the bot script in the emulator.

克隆或下载本仓库，将完整项目解压到目录中，然后启动面板并在模拟器中加载脚本。

### Windows launcher / Windows 启动器

Double-click `start-dashboard.bat`. It prefers a `node-portable` folder beside the repository and also supports Node.js and npm on `PATH`. When the dependency installation is missing, it runs `npm ci`.

双击 `start-dashboard.bat`。启动器优先使用仓库目录旁的 `node-portable`，也支持 `PATH` 中的 Node.js 与 npm。缺少依赖安装时会执行 `npm ci`。

A portable setup can use the following layout.

便携环境可以采用以下目录结构。

```text
tools/
├─ node-portable/
│  ├─ node.exe
│  └─ npm.cmd
└─ PokeBot-NDS-MelonDS-zh-Hans/
   ├─ start-dashboard.bat
   ├─ pokebot-nds.lua
   └─ dashboard/
```

### Terminal startup / 命令行启动

From the repository root, run the following commands in a terminal where Node.js and npm are available. Install dependencies on the first run. Subsequent launches can use `npm start` inside `dashboard`.

在已配置 Node.js 与 npm 的终端中，从仓库根目录执行以下命令。首次运行需要安装依赖，后续可在 `dashboard` 内直接执行 `npm start`。

```sh
cd dashboard
npm ci
npm start
```

Open the [dashboard](http://localhost:3000/dashboard.html) or [configuration page](http://localhost:3000/config.html). The dashboard uses TCP 3000 and the emulator connection uses TCP 51055. Close an existing dashboard before starting another copy on those ports.

打开上述状态面板或设置页。面板使用 TCP 3000，模拟器连接使用 TCP 51055。启动另一份使用相同端口的面板前，先退出已运行的面板。

### Load the Lua script / 加载 Lua 脚本

1. Open the game in the compatible melonDS Lua build. / 在兼容的 melonDS Lua 构建中打开游戏。
2. Choose a task and filters on the configuration page, then save. / 在设置页选择任务与筛选条件并保存。
3. Select **Tools → Run Lua script…** and load this repository's `pokebot-nds.lua`. / 通过该菜单加载本仓库中的主脚本。
4. After editing Lua or switching tasks, use **Tools → Bot controls → Restart bot** to reload the task. / 修改 Lua 或切换任务后，通过该菜单重启脚本。

The main script loads the appropriate files from `lua/methods/` for the detected game. Configuration and logs are created in the Git-ignored `user/` directory.

主脚本会按识别到的游戏加载 `lua/methods/` 中的对应文件，配置与日志保存在 Git 忽略的 `user/` 目录中。

**Manual play (log only)** keeps keyboard control while logging encounters. **Bicycle Friendship Training** supports D/P/Pt and HG/SS. Mount the bicycle on the lane shown in Settings before loading the script. The dashboard uses bundled web assets, and the friendship task logs to the Lua console in Chinese.

**手动模式（仅记录）**保留键盘操作。**骑车刷亲密度**支持《钻石／珍珠／白金》和《心金／魂银》，启动前按设置页的坐标到直道上骑车。面板使用随包提供的网页资源，亲密度任务的 Lua 日志为中文。详细步骤见 [简体中文说明](README.zh-Hans.md)。

## Language selection / 语言选择

Use the navigation bar's **简体中文 / English** selector. The default is Simplified Chinese, identified as `zh-Hans`. The browser remembers the choice across page navigation and refreshes. When browser storage is unavailable, the selector still works for the current page.

使用导航栏的语言菜单切换。默认语言为简体中文，标识为 `zh-Hans`。浏览器会在翻页和刷新后保留选择，存储不可用时仍可切换当前页面的语言。

## Target filters / 目标筛选

Enter YAML under **Config → Target Pokémon → Target traits**. This example selects Chimchar with a Speed IV of 31 and a Special Attack IV of at least 28.

在「设置 → 目标宝可梦 → 目标筛选条件」中填写 YAML。以下示例筛选速度个体值 31、特攻个体值至少 28 的小火焰猴。

```yaml
name: Chimchar
speedIV: 31
spAttackIV: 28
```

All listed conditions must match. Numeric rules specify minimum values. Lists match when one listed value matches. Names inside lists should use the bot's exact English spelling.

所有列出的条件须同时满足。数值条件表示最低值，列表匹配其中一项即可。列表中的名称应按脚本使用的英文拼写填写。

When **Make exceptions for shiny Pokemon / 异色直接视为目标** is enabled, shiny Pokémon qualify regardless of the other rules.

开启该选项后，异色宝可梦会直接命中，即使其余条件未达到设定门槛。

## Inherited D/P/Pt functionality / 继承的 D/P/Pt 功能

These features come from TheCrispo's fork. Their behavior depends on the selected game, task setup, and emulator.

以下功能来自 TheCrispo 分支，实际行为取决于游戏版本、任务准备状态及模拟器。

| English | 简体中文 |
|---|---|
| Starter resets | 御三家重置 |
| Random encounters and small-area encounters | 随机遇敌与小范围遇敌 |
| Gift resets and static encounters | 赠送宝可梦重置与固定遭遇 |
| Roamer resets | 游走宝可梦重置 |
| Fishing | 钓鱼 |
| Egg hatching and automatic daycare handling | 自动孵蛋与寄放屋取蛋 |
| Automatic PC depositing after hatching | 孵化后自动存入电脑 |
| Auto-catching and auto-battling | 自动捕获与自动战斗 |
| Thief and Pickup farming | 小偷与捡拾刷道具 |

Inherited D/P/Pt enhancements include party-slot-1 protection during depositing, live PC scanning and box selection, hatching-route recovery, battle and post-battle timing fixes, PP handling and between-battle lead switching, Platinum Poké Ball handling, save-after-target fixes, fishing diagnostics, and dashboard connection improvements.

继承的 D/P/Pt 增强包括存盒时保护队伍第一格、实时扫描电脑和选择盒子、取蛋存盒后返回孵蛋路线、战斗及战后时序修正、PP 处理与战斗间首发轮换、白金精灵球读取适配、命中后保存修正、钓鱼诊断和面板连接改进。

The source also contains HGSS and Generation V methods. Those tasks require compatibility checks with the relevant game and emulator setup.

源码中也包含 HGSS 与第五世代的专用方法，这些任务需要结合对应游戏和模拟器配置验证兼容性。

## Validation / 验证情况

The bilingual UI has been tested in a browser for language switching, navigation persistence, unsaved-field preservation, configuration payloads, and dynamically rendered labels. Emulator task validation remains specific to each game and mode.

双语界面已在浏览器中验证语言切换、跨页记忆、未保存字段保留、配置提交及动态标签显示。模拟器中的实际任务仍需按具体游戏和模式验证。

## Credits and license / 致谢与许可证

- **wyanido** created PokéBot NDS. / **wyanido** 创建了原始 PokéBot NDS。
- **TheCrispo** maintains the D/P/Pt-enhanced melonDS fork and the accompanying Lua-enabled emulator. / **TheCrispo** 维护 D/P/Pt 增强分支及配套 Lua 模拟器。
- The contributors of [BizHawk](https://github.com/TASEmulators/BizHawk) and [DeSmuME](https://github.com/TASEmulators/DeSmuME) provided a basis for the project. / 感谢这些模拟器的贡献者为原项目提供基础。
- [40 Cakes' Gen III PokéBot](https://github.com/40Cakes/pokebot-gen3) inspired the original project. / 原项目受到 40 Cakes 的第三世代 PokéBot 启发。
- [evandixon](https://projectpokemon.org/home/profile/183-evandixon/) documented the [NDS Pokémon format](https://projectpokemon.org/home/docs/gen-5/bw-save-structure-r60). / 感谢 evandixon 对 NDS 宝可梦数据格式的研究。

PokéBot NDS uses the MIT License. Its copyright and permission notice are preserved in [LICENSE](LICENSE). The bundled Windows LuaSocket runtime has its own MIT notice in [THIRD_PARTY_LUASOCKET_LICENSE.txt](THIRD_PARTY_LUASOCKET_LICENSE.txt).

PokéBot NDS 使用 MIT 许可证，版权与授权声明见上述 LICENSE 文件。随附的 Windows LuaSocket 运行库另附 MIT 声明。
