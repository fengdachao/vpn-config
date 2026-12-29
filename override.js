// Clash Meta / Mihomo 提速与大带宽覆写脚本（不含任何节点密码与订阅链接）
// 适用于 Clash Verge Rev / FlClash / Mihomo Party 等支持 JavaScript 覆写的客户端
// 与 clash-meta-speed-override.yaml 内容保持一致，保留订阅原有的 proxies

const TEST_URL = "http://www.gstatic.com/generate_204";

const dnsConfig = {
  enable: true,
  listen: ":53",
  "enhanced-mode": "fake-ip",
  "fake-ip-range": "198.18.0.1/16",
  "fake-ip-filter-mode": "blacklist",
  "prefer-h3": false,
  "respect-rules": true,
  "use-hosts": false,
  "use-system-hosts": false,
  ipv6: false,
  "fake-ip-filter": [
    "*.lan",
    "*.local",
    "*.arpa",
    "time.*.com",
    "ntp.*.com",
    "+.market.xiaomi.com",
    "localhost.ptlogin2.qq.com",
    "*.msftncsi.com",
    "www.msftconnecttest.com",
  ],
  "default-nameserver": ["223.5.5.5", "119.29.29.29"],
  nameserver: ["https://doh.pub/dns-query", "https://dns.alidns.com/dns-query"],
  "direct-nameserver": [
    "https://doh.pub/dns-query",
    "https://dns.alidns.com/dns-query",
    "223.5.5.5",
    "119.29.29.29",
  ],
  "direct-nameserver-follow-policy": true,
  "proxy-server-nameserver": [
    "https://doh.pub/dns-query",
    "https://dns.alidns.com/dns-query",
    "tls://223.5.5.5",
  ],
  fallback: [
    "https://1.1.1.1/dns-query",
    "https://8.8.8.8/dns-query",
    "https://dns.google/dns-query",
  ],
  "fallback-filter": {
    geoip: true,
    "geoip-code": "CN",
    ipcidr: ["240.0.0.0/4", "0.0.0.0/32"],
    domain: [
      "+.google.com",
      "+.facebook.com",
      "+.youtube.com",
      "+.twitter.com",
      "+.github.com",
      "+.openai.com",
      "+.chatgpt.com",
      "+.anthropic.com",
      "+.claude.ai",
    ],
  },
};

const proxyGroups = [
  {
    name: "主代理",
    type: "select",
    proxies: ["极速自动", "带宽负载均衡", "Hysteria2高速", "港台低延迟", "日新高速", "AI专用", "DIRECT"],
  },
  {
    name: "极速自动",
    type: "url-test",
    url: TEST_URL,
    interval: 300,
    tolerance: 80,
    "include-all": true,
    filter: "(?i)(香港|台湾|新加坡|日本)",
    "exclude-filter": "(?i)(套餐|剩余|重置|到期|官网|法国|韩国|马来)",
  },
  {
    name: "带宽负载均衡",
    type: "load-balance",
    strategy: "consistent-hashing",
    url: TEST_URL,
    interval: 300,
    "include-all": true,
    filter: "(?i)(香港|台湾|新加坡|日本)",
    "exclude-filter": "(?i)(套餐|剩余|重置|到期|官网|法国|韩国|马来)",
  },
  {
    name: "Hysteria2高速",
    type: "url-test",
    url: TEST_URL,
    interval: 300,
    tolerance: 80,
    "include-all": true,
    filter: "(?i)(aw[0-9]|hy2)",
    "exclude-filter": "(?i)(套餐|剩余|重置|到期|官网|美国)",
  },
  {
    name: "港台低延迟",
    type: "url-test",
    url: TEST_URL,
    interval: 300,
    tolerance: 60,
    "include-all": true,
    filter: "(?i)(香港|台湾)",
    "exclude-filter": "(?i)(套餐|剩余|重置|到期|官网)",
  },
  {
    name: "日新高速",
    type: "url-test",
    url: TEST_URL,
    interval: 300,
    tolerance: 80,
    "include-all": true,
    filter: "(?i)(日本|新加坡)",
    "exclude-filter": "(?i)(套餐|剩余|重置|到期|官网)",
  },
  {
    name: "AI专用",
    type: "url-test",
    url: TEST_URL,
    interval: 300,
    tolerance: 100,
    "include-all": true,
    filter: "(?i)(新加坡|日本|美国|台湾)",
    "exclude-filter": "(?i)(套餐|剩余|重置|到期|官网|香港)",
  },
  {
    name: "国内直连",
    type: "select",
    proxies: ["DIRECT", "主代理"],
  },
];

const RULE_SET_BASE = "https://cdn.jsdmirror.com/gh/HosheaPDNX/rule-set@V2.0.0/mihomo";

const ruleProviders = {
  "Local-IP": {
    type: "http",
    behavior: "ipcidr",
    format: "mrs",
    url: `${RULE_SET_BASE}/Local/Local-IP.mrs`,
    path: "./ruleset/Local-IP.mrs",
    proxy: "DIRECT",
    interval: 86400,
  },
  "China-Site": {
    type: "http",
    behavior: "domain",
    format: "mrs",
    url: `${RULE_SET_BASE}/China/China-Site.mrs`,
    path: "./ruleset/China-Site.mrs",
    proxy: "DIRECT",
    interval: 86400,
  },
  "China-IP": {
    type: "http",
    behavior: "ipcidr",
    format: "mrs",
    url: `${RULE_SET_BASE}/China/China-IP.mrs`,
    path: "./ruleset/China-IP.mrs",
    proxy: "DIRECT",
    interval: 86400,
  },
};

const rules = [
  "DOMAIN,sub.yfsbbb.net,DIRECT",
  "DOMAIN-SUFFIX,openai.com,AI专用",
  "DOMAIN-SUFFIX,chatgpt.com,AI专用",
  "DOMAIN-SUFFIX,oaistatic.com,AI专用",
  "DOMAIN-SUFFIX,oaiusercontent.com,AI专用",
  "DOMAIN-SUFFIX,anthropic.com,AI专用",
  "DOMAIN-SUFFIX,claude.ai,AI专用",
  "DOMAIN-SUFFIX,gemini.google.com,AI专用",
  "DOMAIN-SUFFIX,generativelanguage.googleapis.com,AI专用",
  "RULE-SET,Local-IP,国内直连,no-resolve",
  "RULE-SET,China-Site,国内直连",
  "RULE-SET,China-IP,国内直连",
  "MATCH,主代理",
];

function main(config) {
  config = config || {};
  const proxies = Array.isArray(config.proxies) ? config.proxies : [];

  // 可选：为 Hysteria2 节点声明本地带宽以启用 Brutal 拥塞控制。
  // 请按实际宽带填写（单位 Mbps），填写过高会导致丢包反而变慢。
  // for (const proxy of proxies) {
  //   if (proxy && proxy.type === "hysteria2") {
  //     proxy.up = "50 Mbps";
  //     proxy.down = "300 Mbps";
  //   }
  // }

  config.proxies = proxies;
  config.ipv6 = false;
  config["unified-delay"] = true;
  config["tcp-concurrent"] = true;
  config.dns = JSON.parse(JSON.stringify(dnsConfig));
  config["proxy-groups"] = JSON.parse(JSON.stringify(proxyGroups));
  config["rule-providers"] = JSON.parse(JSON.stringify(ruleProviders));
  config.rules = rules.slice();

  return config;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { main };
}
