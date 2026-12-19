<div align="center">
  <br>
  <img src="./docs/assets/icon.png" alt="Lokey App Icon" width="120">
  <br>
  <h1>Lokey (Security Audit & Showcase)</h1>
  <p><strong>纯离线、物理级零联网的 iOS 中文输入法 · 1:1 原生手感零适应成本</strong></p>
  <p>支持 26 键全拼（含常用词组一笔滑行）、九宫格 9 键与小鹤/自然码/微软/搜狗双拼 · Mach-O 二进制符号表与沙盒权限清单独立可审计</p>
  <p>
    <a href="https://lokeyink.com/"><strong>🌐 产品官网与互动体验页</strong></a> ·
    <a href="https://apps.apple.com/app/lokey/id6837653938"><strong>🍎 App Store 下载</strong></a> ·
    <a href="#中文说明">简体中文</a> ·
    <a href="#english">English</a> ·
    <a href="#external-lexicon-packs">📦 外部词库包 (.lokeypack)</a> ·
    <a href="./AUDIT_REPORT.md">🛡️ 二进制审计报告</a> ·
    <a href="./PRIVACY.md">🔒 隐私政策</a>
  </p>
  <p>
    <a href="https://lokeyink.com/"><img alt="Product Showcase" src="https://img.shields.io/badge/%E4%BA%A7%E5%93%81%E5%AE%98%E7%BD%91-Lokey%20Showcase-1D232A?style=flat-square"></a>
    <a href="https://apps.apple.com/app/lokey/id6837653938"><img alt="App Store" src="https://img.shields.io/badge/App%20Store-Download-0F172A?style=flat-square"></a>
    <a href="./AUDIT_REPORT.md"><img alt="Zero Network" src="https://img.shields.io/badge/Zero%20Network-0%20Sockets%20%2F%200%20Trackers-1E7E45?style=flat-square"></a>
    <a href="https://github.com/Kianuni/lokey-frost-pack"><img alt="Frost Pack" src="https://img.shields.io/badge/Frost%20Pack-554K%20Entries%20(mmap)-0EA5E9?style=flat-square"></a>
  </p>
</div>

<div align="center">
  <br>
  <img src="./docs/assets/studio-keyboard.png" width="185" alt="Lokey 1.0.5 体验台、一笔滑行与 1:1 液态玻璃键盘"/>&nbsp;&nbsp;
  <img src="./docs/assets/heatmap-dark.png" width="185" alt="Lokey 纯黑深色外观与点按、滑行双热区云图"/>&nbsp;&nbsp;
  <img src="./docs/assets/schemes-dark.png" width="185" alt="Lokey 六大输入方案与无级震动调校"/>&nbsp;&nbsp;
  <img src="./docs/assets/lexicon-dark.png" width="185" alt="Lokey 只读挂载 55.4 万词白霜扩展词库包"/>
  <br>
  <sub>▲ 1:1 液态玻璃键盘与一笔滑行、曜石深色双热区云图、全方案无级震动调校及 55.4 万词白霜包按需直读</sub>
</div>

---

<a id="中文说明"></a>

## 中文说明

**Lokey** 是一款纯离线、物理级零联网的 iOS 中文输入法，支持 **26 键全拼（含常用词组一笔滑行）**、**九宫格 9 键（原生常驻双行顶栏与多音节连续选拼音）**、**小鹤 / 自然码 / 微软 / 搜狗双拼**与**展开屏对称分拆布局**，**兼顾「1:1 原生手感 · 零适应成本」与「二进制级零联网隐私」**：

- **1:1 原生手感，零适应成本**：透明根视图透出 iOS 26 Liquid Glass 原生液态玻璃底座，精确对齐常规 iPhone 四档高度及折叠展开屏内外双屏几何与光学中心；九宫格主页面常驻原生双行顶栏与横向选拼音条（支持整句多音节连续锁定与单击回退，打字零跳变），候选栏支持四档字号（含特大档位）与上下文智能标点联想；点按零延迟跟手，支持 26 键全拼下单指一笔连滑常用词组、候选栏直接下拉展开筛字、长按展开键（`⌄`）一键收起键盘、横拖 `Shift` / 长按空格移动拼音光标、长按表情键快切单手/分拆模式、空格左侧可配置快捷标点、成对括号引号自动闭合、智能数字时间半角标点（`12:00` / `3.14` / `localhost:8080`）与 `CoreHaptics` `0%–100%` 干脆单脉冲无级震动，从系统自带键盘切换过来无需重新适应。
- **自研「落墨 · Inkstone」端侧离线引擎**：内置端侧轻量神经滑行引擎、**26 键盲打与滑行手感自适应校准**（随日常使用贴合手指落点与易混音，不留原始轨迹）、**双向神经长句语义重排与邻键误触纠错**、**只读 `mmap` 离线语法增强（支持挂载万象中文上下文搭配）**、**下拉候选栏拼音/部首/笔画多维筛字**、**全小写句中无缝中英混输**、**OpenCC 词级简繁实时切换**（简体 / 台灣正體 / 香港標準）、**本机 SQLite 自造词记忆（2–6 字词手选 1 次即升首位、整句语境记忆、点回候选 2 一键恢复、10 秒内退格自动撤销与 21 天遗忘曲线）与自定义快捷短语**（支持 `rq`/`sj`/`xq` 动态日期时间、系统文本替换与鼠须管 Rime `custom_phrase.txt` 本地安全书签双向同步），并支持只读零拷贝 `mmap` 热挂载可选 `55.4 万词` [白霜 `.lokeypack` 扩展包](https://github.com/Kianuni/lokey-frost-pack)（含在线免命令行[词库合包工坊](https://studio.lokeyink.com/)）与个人 Rime 词表，久用轻快不闪退。
- **物理级零联网，Mach-O 二进制与权限清单独立可审计**：宿主应用与键盘扩展在二进制层面均不含任何网络框架、Socket 符号或数据上传，国行设备首次启动亦不会触发系统无线数据联网授权弹窗。关闭系统「允许完全访问」即可使用默认 26 键点按与滑行、内置大词库及盲打纠错；开启仅用于本机 App Group 同步九宫格/双拼/简繁/模糊音等设置、个人词库、外置包与触感震动，依然物理零联网。

`Lokey-Audit` 是 **Lokey** 的公开安全审计与产品展示仓库，提供正式版权限/隐私清单、自动化零联网审计脚本与 Mach-O 二进制核验报告，方便安全研究者与用户独立验证键盘的**物理级零联网隔离**与**Apple 隐私清单声明**。

### 公开审计目录结构

- **[`manifests/`](./manifests)**：与正式版一致的宿主应用（`LokeyApp/`）与键盘扩展（`KeyboardExtension/`）全套 `Info.plist`、`Entitlements` 沙盒权限声明与 `PrivacyInfo.xcprivacy` 隐私清单。
- **[`scripts/audit_zero_network.sh`](./scripts/audit_zero_network.sh)**：零依赖自动化审计脚本，支持一键校验仓库内的权限/隐私清单，或直接对提取后的 `.ipa` / `Lokey.app` / `LokeyKeyboard.appex` 执行 `otool -L`、`nm -u` 与 `codesign` 深度扫描。
- **[`AUDIT_REPORT.md`](./AUDIT_REPORT.md)**：`Lokey 1.0.5 (Build 197)` 分发包 Mach-O 动态库依赖、未定义符号表、内嵌权限签名与 SHA-256 实测报告。
- **[`docs/`](./docs)**：产品官网与交互式输入实验室（<https://lokeyink.com/>）。

### 快速审计与独立验证

#### 1. 校验沙盒权限声明与 Apple 隐私清单
```zsh
./scripts/audit_zero_network.sh --manifests-only
```
自动检查宿主与键盘扩展的 `Info.plist`、`Entitlements` 与 `PrivacyInfo.xcprivacy`，验证无 `NSAppTransportSecurity`、`UIBackgroundModes`、`aps-environment`、iCloud 或网络扩展权限（仅保留本机共享容器 `group.com.kianuni.lokey`），且 `NSPrivacyTracking = false`、`NSPrivacyCollectedDataTypes = []`。

#### 2. 对二进制包执行 Mach-O 零网络符号审计
安全研究者对任意已提取的 `.ipa`、`Lokey.app` 或 `LokeyKeyboard.appex` 运行同一脚本，即可自动核验全部可执行文件的动态库与导入符号表：
```zsh
./scripts/audit_zero_network.sh /path/to/Lokey.ipa
```

或直接使用 macOS 原生系统工具手动核验：
```zsh
APP_DIR="Payload/Lokey.app"
EXT_DIR="$APP_DIR/PlugIns/LokeyKeyboard.appex"

# 1. 检查动态库依赖（0 个网络框架，键盘扩展亦不链接 StoreKit）
otool -L "$APP_DIR/Lokey"
otool -L "$EXT_DIR/LokeyKeyboard"

# 2. 检查未定义导入符号（0 个 Socket / URLSession / NWConnection / CFNetwork 符号）
nm -u "$APP_DIR/Lokey" | grep -E 'socket|connect|getaddrinfo|URLSession|NWConnection|CFNetwork' || echo "0 network symbols"
nm -u "$EXT_DIR/LokeyKeyboard" | grep -E 'socket|connect|getaddrinfo|URLSession|NWConnection|CFNetwork' || echo "0 network symbols"

# 3. 检查内嵌签名权限（仅含本机 App Group 容器）
codesign -d --entitlements - --xml "$EXT_DIR"
```

---

<a id="external-lexicon-packs"></a>

## 外部词库包（`.lokeypack`）格式说明与获取指引 / External `.lokeypack` Lexicon Guide

Lokey 内置开放许可的基础词库（开箱即用，无需联网），同时也支持用户通过本地文件导入被动的只读静态 `.lokeypack` 扩展基础词库包。Lokey 本体永远不会联网下载任何词库；用户手动导入本地文件后，App 在本机完成格式边界与 SHA-256 校验，再以只读方式热挂载至键盘扩展。

### 1. 社区开源扩展词库参考（独立仓库）
- **`Kianuni/lokey-frost-pack`**（独立开源外部词库、网页端词库合包工坊与离线编译器仓库）：
  - 仓库主页：<https://github.com/Kianuni/lokey-frost-pack>
  - 网页端词库合包工坊（Pack Studio，浏览器本地 Web Worker 免命令行合并 `.scel` / `.bdict` / `.qcel` / `.dict.yaml`）：<https://studio.lokeyink.com/>
  - 最新预编译 Release 下载：<https://github.com/Kianuni/lokey-frost-pack/releases/latest>（或高速镜像 <https://packs.lokeyink.com/latest/rime-frost.lokeypack>；`v0.9.11` 约 `83.79 MB`，含 `555,502` 条中文词条、`219,187` 条简拼索引、`21,348` 条英文与混输词条、`419,041` 条上下文搭配与单文件内嵌万象离线语法增强段 `4,635,441` 条搭配边及可独立校验的 `.sha256` 文件）

### 2. iOS 设备导入步骤
1. **下载保存至「文件」App**：用系统浏览器打开上方 Releases 页面下载 `*.lokeypack` 文件至 iPhone「文件」App（或从 Mac 隔空投送 AirDrop 到 iPhone）。
2. **两种任选方式导入 Lokey**：
   - **方式 A（在 Lokey 内导入）**：打开 **Lokey → 词库数据 → 导入外部 `.lokeypack` 词库包**（或进入「管理基础词库与已安装包」），在文件选择器中选中下载好的 `.lokeypack` 文件。
   - **方式 B（用 Lokey 打开）**：在系统「文件」App 中长按或点击该 `.lokeypack` 文件 → 点击左下角**分享** → 选择 **「用 Lokey 打开」**。
3. **本机校验与热挂载**：在预览页核对词条数、来源与 SHA-256 摘要后确认安装，即可零延迟切换生效；在「基础词库管理」中支持多包共存，可随时**一键切回内置词库**或左滑删除外部包。

### 3. 如何自行离线编译 `.lokeypack` 词库包
Lokey 不限制官方签名包，任何用户均可在电脑端使用 [`Kianuni/lokey-frost-pack`](https://github.com/Kianuni/lokey-frost-pack) 提供的零第三方依赖 Python 3 编译器离线打包（复现发布包、追更上游热词，或通过 `--extra-dict` 合入个人/行业 `.dict.yaml` 专业词表）：
```zsh
git clone https://github.com/Kianuni/lokey-frost-pack.git
cd lokey-frost-pack
./scripts/fetch_rime_frost.sh

# 直接编译标准包，或通过 --extra-dict 合入自定义 Rime .dict.yaml / TSV 词表
python3 scripts/build_lokeypack.py --extra-dict my_domain.dict.yaml -o dist/my-custom.lokeypack
```

> **English Summary**: Lokey ships with an independent built-in lexicon and never downloads dictionaries over the network. Users can download a prebuilt community `.lokeypack` (such as [`Kianuni/lokey-frost-pack`](https://github.com/Kianuni/lokey-frost-pack/releases/latest)) or compile their own custom `.lokeypack` offline with `python3 scripts/build_lokeypack.py --extra-dict my_domain.dict.yaml`, save/AirDrop it to the iOS **Files** app, and import it via **Lokey → Lexicon Data → Import External `.lokeypack`** or **Share → Open in Lokey**. Lokey validates format bounds and SHA-256 locally before read-only `mmap` mounting and supports one-tap rollback to the built-in lexicon at any time.

---

<a id="english"></a>

## English

> 🌐 **Product Showcase & Interactive Demo**: **<https://lokeyink.com/>** · 🍎 **App Store**: **[Download on the App Store](https://apps.apple.com/app/lokey/id6837653938)** · Binary Audit Report: **[`AUDIT_REPORT.md`](./AUDIT_REPORT.md)** · Companion Lexicon Pack: **[`Kianuni/lokey-frost-pack`](https://github.com/Kianuni/lokey-frost-pack)** · Privacy Policy: **[`PRIVACY.md`](./PRIVACY.md)**

**Lokey** is an offline, physically zero-network iOS Chinese keyboard supporting **26-key Full Pinyin (with single-stroke word & phrase swipe)**, **9-key T9 Pinyin (with native permanent two-row top bar and chained multi-syllable locking)**, **Xiaohe/Ziranma/Microsoft/Sogou Shuangpin**, and **foldable split layouts**—built around **1:1 native iOS ergonomics (zero learning curve)** and **verifiable zero-data-collection privacy**. Powered on-device by the **Inkstone** engine, it pairs an on-device neural swipe decoder, adaptive blind-typing & swipe feel calibration, bidirectional sentence semantics, pull-down Pinyin/Radical/Stroke candidate filtering, contextual smart punctuation suggestions, Huge candidate font size, long-press chevron keyboard dismiss, inline lowercase CN-EN mixed decoding, word-level OpenCC Simplified/Traditional conversion, left/right one-handed & split layouts, local user-phrase memory with undo rollback & bidirectional Rime `custom_phrase.txt` bookmark sync, single-pulse continuous `CoreHaptics`, and zero-copy `.lokeypack` `mmap` mounting—with zero networking frameworks or socket symbols in compiled binaries.

`Lokey-Audit` is the public security audit and showcase repository for **Lokey**, publishing exact sandbox entitlements, Apple Privacy Manifests, automated Mach-O verification tooling, and binary symbol audit reports so security researchers and users can independently verify physical zero-network isolation.

### Repository Contents

- **[`manifests/`](./manifests)**: Host App (`LokeyApp/`) and Keyboard Extension (`KeyboardExtension/`) `Info.plist`, `Entitlements`, and `PrivacyInfo.xcprivacy` manifests.
- **[`scripts/audit_zero_network.sh`](./scripts/audit_zero_network.sh)**: Automated zero-network auditor validating repository manifests (`--manifests-only`) and extracted `.ipa` / `.app` / `.appex` Mach-O executables (`otool -L`, `nm -u`, `codesign`).
- **[`AUDIT_REPORT.md`](./AUDIT_REPORT.md)**: Reproducible Mach-O dynamic library, symbol table, entitlement, and SHA-256 audit report for `Lokey 1.0.5 (Build 197)`.
- **[`docs/`](./docs)**: Official product showcase and interactive typing demo (<https://lokeyink.com/>).

### Audit & Verification Commands

1. **Manifest & Entitlement Isolation Check**:
   ```zsh
   ./scripts/audit_zero_network.sh --manifests-only
   ```
2. **Mach-O Binary & Symbol Verification (`.ipa` / `.app` / `.appex`)**:
   ```zsh
   ./scripts/audit_zero_network.sh /path/to/Lokey.ipa
   ```
   Or inspect directly with `otool -L`, `nm -u`, and `codesign -d --entitlements - --xml` as documented in [`AUDIT_REPORT.md`](./AUDIT_REPORT.md).

---

<p align="center">
  <sub>
    <strong>Kianuni 苹果生态矩阵 · Apple Ecosystem Works</strong><br>
    <a href="https://lovoxapp.com/"><strong>Lovox · 纯端侧离线语音</strong></a> ·
    <a href="https://github.com/Kianuni/Cutlo">Cutlo</a> ·
    <a href="https://github.com/Kianuni/Erosion-CN">Erosion-CN</a> ·
    <a href="https://github.com/Kianuni/AppleFlow">AppleFlow</a> ·
    <a href="https://github.com/Kianuni/AppleLens">AppleLens</a> ·
    <a href="https://github.com/Kianuni/WQGuard">WQGuard</a> ·
    <a href="https://github.com/Kianuni/Camlo">Camlo · 开幕</a> ·
    <a href="https://github.com/Kianuni/Enkard">Enkard</a>
  </sub>
</p>
