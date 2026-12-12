# Lokey 零联网 Mach-O 二进制与权限清单核验报告 / Zero-Network Binary & Manifest Audit Report

- **审计版本 / Audited Build**: `Lokey 1.0.5 (Build 197)`
- **Bundle Identifiers**:
  - 宿主应用 / Host App: `com.kianuni.lokey` (`Lokey.app/Lokey`)
  - 键盘扩展 / Keyboard Extension: `com.kianuni.lokey.keyboard` (`LokeyKeyboard.appex/LokeyKeyboard`)
- **核验脚本 / Verification Script**: [`scripts/audit_zero_network.sh`](./scripts/audit_zero_network.sh)

---

## 1. 核验结论摘要 / Executive Summary

| 审计维度 / Audit Dimension | `Lokey.app/Lokey` | `LokeyKeyboard.appex/LokeyKeyboard` | 结论 / Result |
| :--- | :--- | :--- | :--- |
| 网络框架链接 (`Network` / `CFNetwork` / `WebKit` / `SafariServices`) | `0` | `0` | PASS |
| 高层网络 API 符号 (`URLSession` / `NWConnection` / `CFSocket`) | `0` | `0` | PASS |
| POSIX 套接字符号 (`socket` / `connect` / `getaddrinfo` / `send` / `recv`) | `0` | `0` | PASS |
| `StoreKit.framework` 链接隔离 | 仅本机买断校验使用 | `0`（完全未链接） | PASS |
| 签名沙盒权限 (`Entitlements`) | 仅 `group.com.kianuni.lokey` | 仅 `group.com.kianuni.lokey` | PASS |
| Apple 隐私清单 (`NSPrivacyTracking` / `NSPrivacyCollectedDataTypes`) | `false` / `[]` | `false` / `[]` | PASS |

---

## 2. 分发包可执行文件校验信息 / Signed Mach-O Binary Digests (`1.0.5 Build 197`)

| 二进制路径 / Mach-O Path | 字节大小 / Size | 未定义导入符号总数 | 网络/Socket 符号数 | SHA-256 |
| :--- | ---: | ---: | ---: | :--- |
| `Payload/Lokey.app/Lokey` | `3,890,640 B` | `1,667` | **`0`** | `bc176f6ddaaee61eb4a9b6b86a477983bacc4504edc1b1da233893a012c951b6` |
| `Payload/Lokey.app/PlugIns/LokeyKeyboard.appex/LokeyKeyboard` | `4,443,408 B` | `1,104` | **`0`** | `588ca76a91c4044e7d3e7af00cf054ac5325085a25b1dc929f0995b121e41a84` |

---

## 3. 动态库依赖实测 (`otool -L`)

### 3.1 键盘扩展 `LokeyKeyboard.appex/LokeyKeyboard`
键盘扩展仅链接图形渲染、触感反馈、本地音频、向量加速与 SQLite 系统库，**不链接任何网络框架，亦不链接 `StoreKit`**：

```text
/usr/lib/libsqlite3.dylib
/System/Library/Frameworks/Foundation.framework/Foundation
/usr/lib/libobjc.A.dylib
/usr/lib/libSystem.B.dylib
/System/Library/Frameworks/Accelerate.framework/Accelerate
/System/Library/Frameworks/AudioToolbox.framework/AudioToolbox
/System/Library/Frameworks/CoreFoundation.framework/CoreFoundation
/System/Library/Frameworks/CoreGraphics.framework/CoreGraphics
/System/Library/Frameworks/CoreHaptics.framework/CoreHaptics
/System/Library/Frameworks/CoreText.framework/CoreText
/System/Library/Frameworks/QuartzCore.framework/QuartzCore
/System/Library/Frameworks/UIKit.framework/UIKit
/usr/lib/libz.1.dylib
/usr/lib/swift/libswift*.dylib (Swift 标准运行时与 SIMD/CoreGraphics 桥接库)
```

### 3.2 宿主应用 `Lokey.app/Lokey`
宿主应用在此基础上仅额外链接 `SwiftUI`、`Combine`、`CryptoKit`、`Security`（本机 Keychain 读取）与 `StoreKit`（仅当用户在买断页主动查看或点击购买/恢复时由系统进程处理），**同样不链接 `Network`、`CFNetwork`、`WebKit`、`SafariServices`、`SystemConfiguration` 或 `libnetwork.dylib`**。

---

## 4. 沙盒权限签名核验 (`codesign -d --entitlements - --xml`)

宿主应用与键盘扩展的内嵌签名权限均仅包含本机跨进程共享容器 `group.com.kianuni.lokey`，不含推送（`aps-environment`）、iCloud、后台模式（`UIBackgroundModes`）或任何网络扩展权限：

```xml
<dict>
  <key>application-identifier</key>
  <string>2V8LA3K6J5.com.kianuni.lokey.keyboard</string>
  <key>com.apple.developer.team-identifier</key>
  <string>2V8LA3K6J5</string>
  <key>com.apple.security.application-groups</key>
  <array>
    <string>group.com.kianuni.lokey</string>
  </array>
</dict>
```

---

## 5. 如何自行复现核验 / Reproduce Locally

1. **校验本仓库公开的权限与隐私清单**：
   ```zsh
   ./scripts/audit_zero_network.sh --manifests-only
   ```
2. **对已脱壳/提取的 `.ipa`、`Lokey.app` 或 `LokeyKeyboard.appex` 执行全量二进制符号审计**：
   ```zsh
   ./scripts/audit_zero_network.sh /path/to/Lokey.ipa
   ```
   或直接使用 macOS 系统命令行工具手动检查：
   ```zsh
   otool -L Payload/Lokey.app/PlugIns/LokeyKeyboard.appex/LokeyKeyboard
   nm -u Payload/Lokey.app/PlugIns/LokeyKeyboard.appex/LokeyKeyboard | grep -E 'socket|connect|getaddrinfo|URLSession|NWConnection|CFNetwork' || echo "0 network symbols"
   codesign -d --entitlements - --xml Payload/Lokey.app/PlugIns/LokeyKeyboard.appex
   ```
