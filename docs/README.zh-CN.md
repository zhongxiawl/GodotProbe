<h1 align="center">Altiveil · GodotProbe</h1>

<p align="center">
  面向已导出 Godot 游戏的运行时检查器<br>
  Windows x64 · 场景树 / 检查器 / GDScript 控制台
</p>

<p align="center">
  <a href="../README.md">日本語</a> ·
  <a href="../README.en.md">English</a> ·
  <a href="../LICENSE">MIT License</a>
</p>

> 本文是社区维护的中文说明（精简版），功能细节、逐项操作示例与故障排查请参考
> [日文 README](../README.md) 与 [英文 README](../README.en.md)。
> 中文界面由本仓库新增，可通过右上角的 **中文** 按钮切换。

GodotProbe 是 Altiveil 的非官方工具，用于启动并检查导出到 Windows 的 Godot 游戏。

无需游戏源码、无需 Godot 编辑器、也无需预先给游戏安装任何插件，就能在游戏运行时定位节点、
读写属性、暂停游戏并执行 GDScript。

## 功能

### 查找并操作节点

- 在场景树中搜索节点与类名，或直接点击游戏画面选取节点
- 在检查器中编辑属性值，支持撤销上一步编辑
- 查看方法列表并调用方法，可创建子节点、更改父节点、删除节点
- 按对象 ID 打开任意对象、列出单例
- 固定常用节点与属性，跨场景切换后仍可一键回到目标

### 读写数值

- 按值、按精确值或按属性名在整个场景内搜索
- 展开 Array、Dictionary、PackedArray，分页浏览并就地编辑
- 在游戏内高亮选中对象，确认它对应画面上的哪个实例
- 复制／粘贴同类型数值，或直接把数值加入状态补丁草稿

### 暂停与追踪变化

- **F8** 暂停游戏，并在控制台执行多行 GDScript；输出、返回值与错误都可从历史中回看
- 按条件暂停：条件表达式成立或目标对象消失时自动停下，并对比注册时与暂停时的状态
- 采集状态 A / B 并查看差异，可按「数值增加／减少／新增节点／消失节点」筛选
- 监视属性值，随时采样并导出为 CSV；时间线与状态补丁可导出为 JSON 反复使用

### 在窗口内查看游戏

- **F9** 释放鼠标，在保留游戏画面的同时操作检查器；**Ctrl+Alt+F9** 为紧急释放
- 也可选择独立窗口模式，让游戏与检查器各占一个窗口

## 下载

在 [Releases](https://github.com/Altiveil/GodotProbe/releases/latest) 的 **Assets** 中下载
`GodotProbe.exe` 并直接运行。Python 已打包进 EXE，无需另行安装。

| 文件 | 内容 |
| :--- | :--- |
| `GodotProbe.exe` | Windows x64 单文件应用 |
| `SHA256SUMS.txt` | 用于校验下载文件的哈希 |
| `LICENSES.txt` | 本体与随附组件的许可声明 |

## 初次使用

1. 启动 `GodotProbe.exe`
2. 把游戏的 EXE 拖到窗口中，或用「浏览」选择可执行文件
3. 点击「启动」；连接成功后左侧出现场景树，右侧显示检查器

### 切换显示语言

右上角有两个语言按钮：

- **English** / **日本語**：在日文与英文之间来回切换
- **中文**：切换到简体中文；再次点击返回之前的语言

选择会记录在本地，下次启动自动沿用。中文文案缺失时会回退显示英文，不会出现空白标签。

## 启动方式与存档

- 默认以隔离副本启动：游戏存档写入会话目录，不影响你原本的存档
- 勾选「保留存档」可让存档在会话之间保留
- 勾选「使用原始 PCK」则读取同盘的原始 PCK，并保护其不被修改
- 「导入存档」可把现有存档复制进会话目录，用于在检查器里复现某个进度

## 运行环境与支持范围

- Windows x64、[WebView2 Runtime](https://developer.microsoft.com/microsoft-edge/webview2/)、Visual C++ Redistributable x64
- 支持 Godot 3.4 及以上的 3 系与 Godot 4 系导出的 Windows 游戏，且 PCK 未被加密

## 开发与构建

```powershell
# 校验公开源码清单
python -B scripts/check-publication.py

# Python 侧单元测试
python -B -m unittest discover -s tests -p 'test_*.py'

# 前端行为测试（Node.js 24）
node --test tests/frontend.test.cjs

# Go 侧（desktop 目录）
go test ./...

# 生成发布用 EXE
pwsh scripts/build-release.ps1
```

界面文案集中在 `desktop/frontend/locale.js`（多语言消息）与 `desktop/frontend/zh-cn.js`
（简体中文词表，以英文文案为键，含带运行时数值的句式规则）。新增文案时同步补一条中文即可。

## 许可与致谢

本体以 MIT 许可发布，详见 [LICENSE](../LICENSE)。
GodotProbe 由 [Altiveil](https://github.com/Altiveil) 开发，本仓库为其分支并补充了简体中文界面。
