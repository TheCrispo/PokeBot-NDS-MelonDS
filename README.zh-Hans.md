# PokéBot NDS 简体中文

[中英对照 README / Bilingual README](README.md)

这是基于 [TheCrispo 的 PokeBot-NDS-MelonDS](https://github.com/TheCrispo/PokeBot-NDS-MelonDS) 制作的简体中文分支。原项目是 [wyanido 的 PokéBot NDS](https://github.com/wyanido/pokebot-nds)，此处从本地已使用的 TheCrispo 版本 `3be9604` 开始。D／P／Pt 的改动记录见 [MODIFICATIONS.md](MODIFICATIONS.md)。

面板支持简体中文（`zh-Hans`）和 English，默认显示简体中文。通过导航栏的语言菜单切换，浏览器会记住选择。切换语言会保留尚未保存的表单内容，并同步更新设置页、状态页、任务选项和常见提示。浏览器禁用本地存储时，当页仍可切换语言。

当前汉化覆盖网页状态面板、设置页、任务选项和常见提示。模拟器中的游戏语言、Lua 控制台输出、面板从游戏读取的精灵名称和地图名称等沿用原版。YAML 筛选字段及英文名称按原格式填写。游戏版本及语言支持沿用分支的兼容情况。

## 启动

准备支持本项目 Lua 脚本的模拟器，例如 [TheCrispo 的 melonDS Lua 构建](https://github.com/TheCrispo/melonDS-PokeBot-Lua)。

Windows 上可以双击本目录的 `start-dashboard.bat`。启动器优先查找与本项目目录同级的 `node-portable`，例如工作区的 `tools/node-portable`，也支持系统 PATH 中已安装的 Node.js 和 npm。首次启动会在缺少依赖时运行 `npm ci`。

也可以在 `dashboard` 目录中用已配置 Node.js 和 npm 的终端手动启动：

```powershell
npm ci
npm start
```

首次运行需要 `npm ci` 安装依赖。之后运行 `npm start` 即可。面板默认地址为 [http://localhost:3000/dashboard.html](http://localhost:3000/dashboard.html)，设置页地址为 [http://localhost:3000/config.html](http://localhost:3000/config.html)。如已有另一个 PokéBot 面板进程，先退出它，释放 TCP 3000 和 51055。

打开模拟器并载入游戏，在 Lua 控制台加载本分支目录中的 `pokebot-nds.lua`。设置页面可以选择挂机任务和筛选条件。保存后若任务未切换，重新加载 Lua 脚本。首次启动会在本分支目录中生成独立的 `user` 配置和日志。

### 手动模式和骑车刷亲密度

- **手动模式（仅记录）**保留键盘操作。保存设置后重新加载 Lua，脚本会继续读取和记录遇敌。
- **骑车刷亲密度**支持《钻石／珍珠／白金》和《心金／魂银》。先把目标宝可梦放入指定队伍位置，再到设置页标出的培育屋直道骑上自行车。保存任务设置并重新加载 Lua。达到目标后脚本停止，游戏进度请自行保存。
- 面板使用包内的网页资源。首次安装 Node.js 依赖时需要联网。页面可在右上角切换简体中文和英语，亲密度任务的 Lua 控制台消息使用中文。

## 筛选示例

在「设置 → 目标宝可梦 → 目标筛选条件」中使用 YAML。字段名和宝可梦英文名按脚本所用的格式填写。以下示例筛选速度 31、特攻至少 28 的小火焰猴。

```yaml
name: Chimchar
speedIV: 31
spAttackIV: 28
```

同一组中的条件都必须满足。未填写的个体值不设限制。开启「异色直接视为目标」时，遇到异色会直接命中。

白金、钻石、珍珠和第五世代的「御三家重置」会轮换勾选的御三家。《心金／魂银》每轮读取三只候选，按目标筛选条件判断是否停止。若只刷某一只，可在规则中填写它的英文名。

## 致谢与许可证

保留 wyanido 原项目的 MIT [LICENSE](LICENSE) 和 [LuaSocket 许可证说明](THIRD_PARTY_LUASOCKET_LICENSE.txt)。感谢 TheCrispo 的 D／P／Pt 适配与 melonDS Lua 支持。
