# vpn-config

Clash Meta / Mihomo 提速与大带宽覆写配置。适用于 OpenClash、Clash Verge Rev、FlClash、Mihomo Party 等基于 Mihomo 内核的客户端。

> 本仓库**不保存任何节点密码、UUID 或订阅链接**，只包含 DNS、策略组与规则等通用覆写内容。节点仍来自你自己的订阅。

## 优化内容

- **干净的 DNS**：国内 DoH（doh.pub / 阿里 DNS）解析，fake-ip 模式，关闭 IPv6，`8.8.8.8` 等境外 DNS 只作为 fallback，避免与 IPv6 / 国内解析冲突导致的慢速与污染。
- **排除无效与慢速节点**：过滤“套餐 / 剩余 / 重置 / 到期 / 官网”等信息节点，以及较慢的法国、韩国、马来节点。
- **分离策略组**：
  - `极速自动`：港 / 台 / 新 / 日节点按延迟自动选择。
  - `带宽负载均衡`：同一批节点做 consistent-hashing 负载均衡，适合大流量下载。
  - `Hysteria2高速`：Hysteria2 节点自动测速选择。
  - `港台低延迟`、`日新高速`：按地区细分。
  - `AI专用`：OpenAI / ChatGPT / Claude / Gemini 走新 / 日 / 美 / 台节点（排除香港）。
- 开启 `unified-delay` 与 `tcp-concurrent`，国内站点与 IP 通过规则集直连。

## 文件

| 文件 | 用途 |
| --- | --- |
| `clash-meta-speed-override.yaml` | YAML 覆写模板（OpenClash 覆写 / 支持 YAML 覆写的客户端） |
| `override.js` | JavaScript 覆写脚本 `function main(config)`（Clash Verge Rev / FlClash / Mihomo Party），保留订阅中的 `proxies` |

## 远程链接

YAML 覆写：

- `https://cdn.jsdmirror.com/gh/fengdachao/vpn-config@main/clash-meta-speed-override.yaml`
- `https://raw.githubusercontent.com/fengdachao/vpn-config/main/clash-meta-speed-override.yaml`

JS 覆写：

- `https://cdn.jsdmirror.com/gh/fengdachao/vpn-config@main/override.js`
- `https://raw.githubusercontent.com/fengdachao/vpn-config/main/override.js`

国内网络建议优先使用 jsdmirror 链接。

## 使用方法

- **Clash Verge Rev**：订阅 → 右键 → 扩展脚本，粘贴 `override.js` 内容（或在「覆写」中通过远程链接导入）。
- **FlClash / Mihomo Party**：在覆写 / 脚本中添加上述远程链接或粘贴脚本内容。
- **OpenClash**：在「覆写设置」中引用 YAML 远程链接，或将策略组、规则复制到自定义配置中。

### 可选：Hysteria2 Brutal 拥塞控制

`override.js` 的 `main` 函数中有一段注释代码，可为 `hysteria2` 节点设置 `up` / `down`。取消注释并按实际宽带填写即可启用 Brutal；数值填得过高反而会因丢包变慢。

## 安全提醒

请勿把订阅链接、节点密码或 UUID 提交到本仓库。
