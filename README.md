<h1 align="center">Altiveil · GodotProbe</h1>

<p align="center">
  面向已导出 Godot 游戏的运行时检查器<br>
  Windows x64 · 场景树 / 检查器 / GDScript 控制台
</p>

<p align="center">
  <a href="docs/README.ja.md">日本語版はこちら</a> ·
  <a href="README.en.md">English</a>
</p>

<p align="center">
  <a href="https://github.com/zhongxiawl/GodotProbe/releases/latest"><img src="https://img.shields.io/github/v/release/zhongxiawl/GodotProbe?style=flat-square&amp;label=release&amp;color=477A62" alt="Latest release"></a>
  <a href="#运行环境与兼容范围"><img src="https://img.shields.io/badge/platform-Windows%20x64-3876AB?style=flat-square" alt="Windows x64"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-477A62?style=flat-square" alt="MIT License"></a>
</p>

<p align="center">
  <a href="#功能">功能</a> ·
  <a href="#下载">下载</a> ·
  <a href="#初次使用">初次使用</a> ·
  <a href="#详细用法">详细用法</a> ·
  <a href="#启动方式与存档">启动方式与存档</a> ·
  <a href="#运行环境与兼容范围">兼容范围</a> ·
  <a href="#常见问题">常见问题</a> ·
  <a href="https://github.com/zhongxiawl/GodotProbe/issues">Issues</a>
</p>

GodotProbe 是 Altiveil 的非官方工具，用于启动并检查导出到 Windows 的 Godot 游戏。

你可以在游戏运行时查找节点、修改属性值、暂停游戏并执行 GDScript。

无需游戏源码、无需 Godot 编辑器，也无需预先给游戏安装任何插件。

<p align="center">
  <img src="docs/screenshots/godotprobe.png" width="1100" alt="正在编辑 Player 坐标的 GodotProbe 界面，右上角高亮了语言按钮">
  <br><sub>通过右上角高亮的语言按钮可以切换界面显示语言</sub>
</p>

## 功能

### 查找并操作节点

- **场景树自动刷新**

  即使切换了场景，也会保留剩余节点的选中状态与展开、折叠状态。

- **按名称 / 类名搜索与固定**

  可以按节点名或类名查找节点，并把常用的节点、属性按游戏保存下来。

- **画面选取与高亮**

  点击画面中的可疑位置查找节点候选，并在画面上标出所选节点的位置。

- **节点开关与层级操作**

  行首的电源按钮可以切换节点的处理与显示；在「操作」页可以创建节点、更改父节点、删除节点。

### 读写数值

- **属性编辑、复制与撤销**

  可以编辑坐标、颜色等数值，复制到同类型属性，或撤销已写入的修改。

- **数组 / 字典 / Resource**

  可以展开数组、字典的元素进行编辑；支持预览 Texture、试听音频。

- **整个场景内的值搜索**

  即使不知道变量名，也能从当前画面上看到的 HP 等数值反查对应的属性。

- **方法调用与引用追踪**

  可以传入参数调用方法，并从 Object 引用、ID、Engine 单例打开目标对象。

- **信号连接**

  沿信号的发送端与接收端追溯，查看它连接到了哪个节点的哪个方法。

- **状态补丁**

  可以把多项修改保存为 JSON，下次启动时核对目标与当前值后批量套用。

### 暂停与追踪变化

- **暂停与游戏速度**

  在游戏画面按 F8 即可暂停 / 继续，还可以调节运行速度。

- **GDScript 控制台**

  暂停期间可以执行多行代码或简短表达式；输出、返回值与错误都能从历史中回看。

- **条件暂停**

  指定数值异常时，或正在追踪的节点消失时，可以自动停下游戏。

- **A / B 状态差分**

  对比操作前后采集的状态，筛选出增减的数值与进出的节点。

- **属性监视与时间线**

  用曲线与 CSV 追踪数值变化；节点进出、编辑与暂停的记录可导出为 JSON。

## 下载

请在自研游戏，或已获得调查 / 修改许可的游戏上使用。

控制台中的代码会在游戏内执行，可能影响游戏状态与存档。

从 [**最新 Release**](https://github.com/zhongxiawl/GodotProbe/releases/latest) 的 **Assets** 中选择 `GodotProbe.exe`，保存到任意文件夹后打开即可。

**Windows x64 单文件 EXE** 已内置 Python，无需另行安装 Python。

如果缺少下列 Windows 运行时，可从 Microsoft 获取：

[WebView2 Runtime](https://developer.microsoft.com/en-us/microsoft-edge/webview2/) · [Visual C++ Redistributable x64](https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist/)

| 分发文件 | 用途 |
| :--- | :--- |
| **`GodotProbe.exe`** | 下载后可直接启动 |
| `SHA256SUMS.txt` | 用于核对本地 EXE 与分发文件的哈希 |
| `LICENSES.txt` | 查看本体与随附组件的许可声明 |

<details>
<summary>Windows 弹出警告时：核对发布来源与 SHA-256</summary>

分发的 EXE 没有代码签名。

出现 SmartScreen 警告时，请确认下载来源是本仓库的 Release。

[Microsoft SmartScreen 说明](https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/smartscreen-reputation)

在下载目录中执行以下命令：

```powershell
Get-FileHash -LiteralPath '.\GodotProbe.exe' -Algorithm SHA256
```

把算出的哈希与同一 Release 中 `SHA256SUMS.txt` 里 `GodotProbe.exe` 一行比对。

不一致的文件请勿启动，并核实下载来源。

如果被杀毒软件误报，可通过 Microsoft 提交渠道申请确认：

[Microsoft Security Intelligence](https://www.microsoft.com/en-us/wdsi/filesubmission)

</details>

## 初次使用

> [!NOTE]
> 默认设置下，通过 GodotProbe 游玩产生的存档会在退出游戏时清除。
>
> 如果想接着上次的进度继续调查，请在拖入 EXE 之前先打开「保留存档」。

1. **选择显示方式**

   想同时查看游戏与检查器时，在顶部选择「GUI 内」。

2. **启动游戏**

   通过「浏览」选择游戏 EXE 后点「启动」，或直接把 EXE 拖到操作面板。

   右上角出现 Godot 版本、左侧显示场景树，即表示连接成功。

3. **选择节点**

   在左侧树中按名称查找，或点「画面选取」后点击游戏内的目标。

4. **修改数值**

   在右侧检查器中选择 `position` 等属性，输入新值后点「应用」。

### 切换界面语言

点击右上角的 **English** 可切换到英文；回到日文时点击同一位置的 **日本語**。

点击 **中文** 切换到简体中文；再次点击回到之前的语言。

选择会在下次启动时沿用。

游戏内的节点名、属性名与游戏日志仍按原始文本显示。

### 查看 GodotProbe 版本

点击右上角的 **ⓘ** 可以查看当前 GodotProbe 的版本号。

同一面板中还可以用默认浏览器打开 Altiveil 官方 GitHub。

[Altiveil 官方 GitHub](https://github.com/Altiveil)

### 鼠标被游戏锁定时

在 GUI 内按 **F9** 可以在保留游戏画面的同时释放鼠标。

再按一次 **F9** 并点击游戏画面即可回到操作。

| 按键 | 作用 |
| :--- | :--- |
| **F9** | 在 GUI 内切换游戏与 Inspector 的输入 |
| **F8** | 焦点在游戏画面时暂停 / 继续 |
| **Ctrl+Enter** | 执行控制台中的代码或表达式 |
| **Ctrl+Alt+F9** | 临时隐藏游戏画面，紧急释放鼠标 |

想在问题发生的瞬间进行调查时，先在游戏画面按 **F8** 暂停，再按 **F9** 切到 Inspector。

## 启动方式与存档

| 设置 | 使用场景 |
| :--- | :--- |
| **GUI 内 / 独立窗口** | 选择游戏与检查器在同一窗口显示，还是分窗排列 |
| **普通副本启动** | 在「保存位置」所选驱动器上生成游戏的启动副本 |
| **原始 PCK 启动** | 从同盘直接启动对应游戏，省去复制原始 EXE 与 PCK |
| **保留存档** | 按游戏保留存档，下次启动可接着调查 |
| **导入存档** | 首次使用时把已有存档复制到专用配置目录 |

原始 PCK 启动仍需要周边文件与存档可用空间。

原始 PCK 启动连不上时，可取消该选项，改用普通副本启动。

### 会影响原有存档吗？

通过 GodotProbe 启动的游戏会使用独立的 Godot 默认存档目录（`user://`）。

打开「保留存档」后，下次选择同一路径的 EXE 即可沿用同一存档继续调查。

想从平时的存档开始时，可在首次使用时导入存档目录。

> [!IMPORTANT]
> 游戏自定义的保存位置或云同步可能影响原有数据。
>
> 必要的存档请事先备份。

<details>
<summary>备份存档 / 卸载 GodotProbe</summary>

1. 退出游戏与 GodotProbe。
2. 在资源管理器地址栏输入 `%LOCALAPPDATA%\Altiveil\GodotProbe`。
3. 需要保留存档、固定项、保存的代码与状态补丁时，把 `data` 文件夹复制到其他位置。
4. 删除应用时移除 `GodotProbe.exe`；确认备份后，也可以删除上述配置目录。

启动时指定的其他文件夹，以及导出的 CSV、JSON 会保留不动。

</details>

<details>
<summary>查看与游戏的通信方式</summary>

GodotProbe 与同一台电脑上的游戏通过 `127.0.0.1` 通信；连接时会核对每次启动的令牌、进程 ID 与保存位置。

</details>

## 运行环境与兼容范围

| 项目 | 兼容范围 |
| :--- | :--- |
| PC | Windows x64、WebView2 Runtime、Visual C++ Redistributable x64 |
| 游戏 | 导出到 Windows 的 Godot 3.4 及以上 3 系、Godot 4 系 |
| 游戏数据 | Godot 3 的 V1 与 Godot 4 的 V2～V4（未加密，EXE 内置或同名外置 `.pck`） |
| 连接 | 可检查由 GodotProbe 启动的游戏 |
| GUI 内显示 | 可在可嵌入的 Windows 窗口中使用 |

加密 PCK、自定义打包、附加到已运行进程均不在支持范围内。

撤销可恢复的范围仅限已记录的属性值。

3D 画面选取依赖碰撞判定，没有碰撞形状的对象请从树中查找。

[功能对照表](docs/FEATURES.md) · [状态差分解读](docs/SNAPSHOT_SEMANTICS.md) · [GodotProbe 运行规范](shiyou.md)

## 详细用法

选择接近目标的指南，展开想要的操作步骤。

| 想做的事 | 指南 |
| :--- | :--- |
| 接着存档进度调查，鼠标被游戏占用 | [启动并开始调查](#启动并开始调查) |
| 移动角色、定位按钮的处理逻辑 | [找到节点并修改数值](#找到节点并修改数值) |
| 不知道 HP 的变量名，想查看出问题的瞬间 | [调查异常时的状态](#调查异常时的状态) |
| 数值被自动还原，想复用同样的调整 | [保存记录并复用修改](#保存记录并复用修改) |

只有图标的按钮，把鼠标悬停在上面即可查看操作内容。

### 启动并开始调查

<details>
<summary><strong>启动较大的游戏 / 导入已有存档</strong></summary>

1. **确定要启动的 EXE**

   通过「浏览」选择游戏本体的 EXE。

   有外置 `.pck` 或 DLL 时，保持与游戏本体相同的目录结构启动。

2. **选择会话保存位置**

   普通启动时，可通过顶部的存储图标选择有剩余空间的驱动器。

   使用「原始 PCK 启动」时，选择与游戏本体相同的驱动器。

3. **接着进度调查时准备存档**

   勾选「保留存档」。

   首次使用已有存档时，通过文件夹图标「首次启动时复制存档」选择包含存档文件的目录。

4. **启动并确认连接**

   确定显示方式后点「启动」。

   右上角显示 Godot 版本、左侧出现场景树后，即可从检查器开始调查。

   下次选择同一路径的 EXE 并保持「保留存档」即可沿用同一配置。

   导入仅用于首次使用，不会覆盖已有配置。

   「原始 PCK 启动」连不上时，取消勾选改用普通副本启动。

   拖拽启动时会沿用当时的显示方式与启动设置。

</details>

<details>
<summary><strong>在鼠标被锁定的游戏中操作 Inspector 并回到游戏</strong></summary>

1. 启动前选择「GUI 内」，点击中央画面操作游戏。
2. 想调查当时状态时按 **F8** 暂停，再按 **F9** 释放鼠标。
3. 保留游戏画面显示，操作左右两侧的树与检查器。
4. 再按一次 **F9** 点击中央画面；若处于暂停状态，按 **F8** 继续。

**F9** 切换的是输入方向。

边运行游戏边查值时，可以不按 **F8**，只使用 **F9**。

游戏无响应、鼠标无法收回时，可按 **Ctrl+Alt+F9** 临时隐藏嵌入画面。

返回时使用 **F9** 或「回到游戏画面」。

</details>

### 找到节点并修改数值

<details>
<summary><strong>从画面查找节点，并固定下来以便下次快速打开</strong></summary>

1. 点击左上角准星图标「画面选取」。
2. 在游戏输入有效的状态下，左键点击想调查的按钮或角色。
3. 顶部列出候选后选择一个，用检查器中的眼睛图标高亮。
4. 目标确认无误后点「固定节点」；想保留数值则选择对应属性一并固定。

候选重叠时，可对照节点名与类名重新选择。

3D 选取使用相机发出的碰撞判定，没有碰撞形状的对象请从左侧名称 / 类名搜索。

用于选取的点击有时也会传到游戏内。

点击后会切换场景的按钮，最好在触发前先在树中找到，便于调查。

固定项按游戏保留。

切换场景后找不到目标时，推进到该节点存在的场景，再从固定项重新打开。

</details>

<details>
<summary><strong>修改 Player 坐标，确认结果后还原</strong></summary>

流程与开头截图一致。

想移动 2D 节点用 `position`；只想切换显示用 `visible`。

1. **选择属性行**

   在树中选择 `Player`，在右侧「属性」中搜索 `position`，打开类型为 `Vector2` 的行。

2. **输入符合类型的值**

   在输入框填写 `88, -62` 后点「应用」。

   `position` 是相对父节点的坐标；要查看 2D 场景中的全局坐标请确认 `global_position`。

3. **查看回读的数值**

   查看检查器与画面下方的显示。

   若移动逻辑等导致数值随即被还原，可暂停游戏再试，或用下文的监视与时间线追踪前后变化。

4. **还原为编辑前的值**

   点击「撤销编辑」。

   若游戏侧已写入其他值，会作为冲突显示；请先查看当前值再决定下一步。

| 属性类型 | 检查器输入示例 |
| :--- | :--- |
| Bool | `false` |
| Int | `100` |
| Float | `1.25` |
| String | `Ready` |
| Vector2 | `88, -62` |
| Vector3 | `0, 1.5, -3` |

也可以用行首电源按钮切换节点的处理与显示。

只想改变显示时编辑 `visible`；若父节点设置会影响显示或处理，请一并查看层级。

</details>

<details>
<summary><strong>查看数组元素 / Resource / 信号连接</strong></summary>

| 想查看的内容 | 打开方式 |
| :--- | :--- |
| Array、Dictionary、Packed 数组 | 选择对应属性，打开「数组 / 字典」 |
| Texture、AudioStream 等 Resource | 从属性点「打开引用」，使用检查器中的「媒体」 |
| 连接到按钮 `pressed` 的处理 | 选择按钮节点，「信号」→「发送端」中查找 `pressed` |
| 只知道 ID 的 Object | 在「对象」的 Object ID 栏输入 ID 后点「打开」 |

数组、字典元素的输入形式与普通属性栏不同。

字符串填 `"Ready"`，坐标填 `Vector2(88, -62)`，按 Godot Variant 写法输入同类型的值。

还原元素编辑时使用集合栏的「撤销」。

信号中可以打开连接目标节点，查看其方法与当前属性。

反方向追溯时切换到「接收端」；回到上一个节点点「返回引用来源」。

只想确认方法结果时，在「操作」→「获取方法」中选择 `get_path`，参数栏填 `[]` 后点「调用」，即可返回所选节点的路径。

</details>

### 调查异常时的状态

<details>
<summary><strong>不知道 HP 变量名时：用当前值与 A/B 差分查找</strong></summary>

例如画面 HP 为 `100`，受击后变为 `75`。

以下为输入示例，请替换为实际游戏中看到的数值。

1. **从当前值列出候选**

   右侧放大镜「值搜索」选择「值一致」，HP 为 `100` 时搜索 `100`。

   点击结果即可在检查器中打开该属性的最新值。

2. **采集受击前后的状态**

   候选较多时在「诊断」中按 **A**；采集完成后在游戏中受一次击，再按 **B**。

3. **只显示减少的数值**

   按 **A → B** 选择「数值减少」，在搜索栏输入角色名或 `75`。

   打开结果中的当前节点，把候选加入「监视」，确认下次受击是否同样变化。

「值一致」按显示字符串比较。

搜索显示为 `100.0` 的属性时，使用该写法或用「值包含」扩大候选。

切换场景前后的调查也可使用同一 **A → B**。

选择「新增节点」「消失节点」可与数值增减分开确认。

差分中出现无法采集到的值时，请把该范围一并纳入结果解读。

[状态差分解读](docs/SNAPSHOT_SEMANTICS.md)

</details>

<details>
<summary><strong>在 UI 消失的瞬间暂停</strong></summary>

1. **确定目标与记录范围**

   选择 UI 节点并打开「诊断」。

   最初选择「仅目标」；还需对比父节点或周围状态时选择「整个场景」。

2. **登记暂停条件**

   「条件式」填入 `target.visible == false`，点「添加条件」。

   想排除一闪而过的现象，在「持续 ms」填 `200`。

   留空则在观测到条件为真时立即暂停。

3. **复现并查看哪些值发生了变化**

   在游戏中复现问题。

   暂停后在「暂停历史」中选择对应次数，用「暂停差分」查看自条件登记以来变化的值。

4. **再次调查**

   触发过的条件会失效，继续追踪同一现象时需重新登记条件。

   追踪节点本身消失的现象时，把类型切换为「目标消失」。

`visible` 是所选节点自身的值。

因子节点因父节点显示设置而不可见时，也可以给影响画面的父节点设置条件。

</details>

<details>
<summary><strong>暂停期间执行多行 GDScript 并读取数值</strong></summary>

在游戏中复现问题，按 **F8** 暂停。

鼠标被锁定的游戏可继续按 **F9**。

在树中选择节点，把「控制台」切到 **GDScript**，用 **Ctrl+Enter** 执行以下代码：

```gdscript
var children = []
for child in target.get_children():
    if child is CanvasItem:
        children.append({
            "name": str(child.name),
            "visible": child.visible
        })
context["last_child_count"] = children.size()
print("CanvasItem children: ", children.size())
return children
```

返回所选节点直属的 2D / UI 子节点名称与自身可见性。

没有子节点时，`print()` 件数为 `0`，返回值为空数组。

| 控制台可用对象 | 用途 |
| :--- | :--- |
| `target` | 访问检查器所选 Object 的值与方法 |
| `root` | 从场景树根 Window 查找节点 |
| `context` | 像 `context["last_child_count"]` 那样在同一连接内向下次执行传递值 |
| Expression | 一行执行 `target.get_path()` 这类简短表达式 |
| 保存代码 | 命名保存代码与执行模式，下次手动载入 |

控制台历史可回看执行代码、输出、返回值、错误与耗时。

想把之前的代码填回输入框时，使用「从历史输入」。

改动游戏的代码与方法调用不纳入 Inspector 的撤销范围。

处理在游戏内同步执行，试运行代码请限定次数并避免死循环。

</details>

### 保存记录并复用修改

<details>
<summary><strong>在历史中确认修改的值何时被还原</strong></summary>

例如把移动速度从 `150` 改为 `200`，下一步又被还原。

1. **监视修改前的值**

   在检查器中选择目标速度属性，点「监视」。

   确认当前值出现在监视栏；若已停止自动刷新，用「立即获取」保留修改前的值。

2. **开始记录后再修改**

   点「时间线」的「开始记录」。

   回到检查器应用 `200`，在结果栏确认写入后的值，再复现问题。

3. **查看值在什么时机发生变化**

   在时间线中按「编辑后变化」或「监视值」筛选，对比修改后的值与下次观测到的值。

   监视栏「历史」中还可查看数值曲线与采集时间。

4. **导出需要的记录**

   用监视栏「保存 CSV」导出保留中的监视值；用时间线「保存 JSON」导出符合当前筛选条件的事件。

「编辑后变化」表示被监视属性在写入后又发生了变化。

要进一步定位到改写数值的函数，需对照游戏侧日志与时间。

监视联动自动刷新的 `0.5s`、`1s`、`2s`，每项保留最近 300 个采样。

短暂变化可能发生在两次采集之间，必要时结合手动获取、条件暂停、A/B 差分使用。

</details>

<details>
<summary><strong>把多项调整一起保存，下次启动时套用</strong></summary>

这里以同时调整自研构建的移动速度与相机 FOV 为例。

1. **把修改堆入草稿**

   在持有速度的节点输入数值，不点「应用」而点「加入补丁」。

   重新选择相机，给 `fov` 填入新值并重复同一操作。

2. **保存补丁**

   打开「状态补丁」，查看草稿中的节点名、属性名与修改前后的值。

   按游戏使用时命名后点「保存」；要导出 JSON 时点「持出」。

3. **下次启动时核对目标**

   推进到同一场景，从「保存的补丁」选择，或用「读取」打开 JSON。

   「套用前检查」会核对节点路径与类名、属性类型与当前值。

4. **边看结果边套用**

   点「批量套用」，逐行确认结果。

   中途出现冲突时，后续写入会停止。

   若已套用的部分在最近撤销历史中，可用「批量撤销」逆序还原已写入的值。

| 套用前状态 | 下一步查看 |
| :--- | :--- |
| **可套用** | 核对当前值与新值后再套用 |
| **已变更** | 已是新值，跳过该行写入 |
| **目标缺失** | 推进到生成补丁的场景后重新检查 |
| **类型 / 属性不符** | 查看当前检查器中该行是否还在、类型是否已变 |
| **当前值已变** | 与登记为修改前的值对比，必要时按当前值重做草稿 |

游戏内随流程变化的值，建议在与生成时相同的场景或暂停状态下核对，便于追踪原因。

</details>

## 常见问题

| 症状 | 首先检查 |
| :--- | :--- |
| GodotProbe 窗口打不开 | 下载栏提到的 WebView2 Runtime 与 Visual C++ Redistributable x64 |
| 游戏启动不了 / 连不上 | 核对游戏本体 EXE 与 PCK 位置；原始 PCK 启动时取消勾选重试 |
| 启动副本空间不足 | 通过顶部存储图标选择有剩余空间的驱动器 |
| GUI 内无法移动鼠标 | 按 **F9** 切到 Inspector 操作；无反应时用 **Ctrl+Alt+F9** 紧急释放 |
| 「撤销编辑」报冲突 | 查看游戏之后是否改写了该值，在检查器中重新获取最新值核对 |

报告问题时，请附上 GodotProbe 版本号、Windows 版本、能确认的游戏 Godot 版本、启动方式、复现步骤、预期结果与实际显示。

附带日志或截图时，请隐去用户名、本地路径与存档内容。

[GitHub Issues](https://github.com/zhongxiawl/GodotProbe/issues)

## 开发与构建

在 Windows 上准备 Go 1.26 以上与 PowerShell 7，在仓库根目录执行：

```powershell
pwsh -File scripts/build-release.ps1
```

`dist/` 下会输出单文件 EXE、许可声明与校验和。

[Go 配置](desktop/go.mod) · [随附文件清单](scripts/release-manifest.json) · [版本号](desktop/version.txt)

## 许可与致谢

GodotProbe 是 Altiveil 开发的非官方工具。

源代码采用 MIT License。

[MIT License](LICENSE)

随附库与运行时的许可可在所下载版本的 **Assets** 中 `LICENSES.txt` 查看。

| 项目 | 作者 / 开发方 |
| :--- | :--- |
| GodotProbe | **Altiveil** |
| Godot Engine | [Godot contributors](https://godotengine.org/) |
| Wails | [Wails contributors](https://github.com/wailsapp/wails) |
| CPython | [Python Software Foundation](https://www.python.org/psf/) |

> 本仓库为上述项目的分支，补充了简体中文界面与中文说明。
