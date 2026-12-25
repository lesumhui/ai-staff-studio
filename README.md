# AI 员工 STUDIO · 开源生态与扩展模板库（Open-Core）

[![License: AGPL v3](https://img.shields.io/badge/License-AGPL%20v3-blue.svg)](./LICENSE)
[![Pro Release](https://img.shields.io/badge/Pro%20Commercial-v3.2.0-16a34a.svg)](https://github.com/lesumhui/ai-staff-studio-releases/releases/latest)
[![Extension Hub](https://img.shields.io/badge/OPC%20Hub-opc.gz009.com-2563eb.svg)](https://opc.gz009.com)

> 本仓库为 **AI 员工 STUDIO** 的开源扩展模板、协议规范与开发文档仓库（采用 **AGPL-3.0** 协议），面向开发者提供 **零依赖 MCP Server 模板、Skill 技能规范、工作流模板与接入文档**。  
> 如需开箱即用的完整桌面端工作台、AI 员工多 Agent 协作、飞书双向同步、AI 客服与短剧/电商全链路，请前往商业授权发行仓库下载 **Pro 商业授权版**。

---

## 生态定位：开源扩展版（本仓库） vs 商业授权版（Pro）

| 能力维度 | 开源扩展模板（本仓库 · AGPL-3.0） | Pro 商业授权版（[Releases 下载](https://github.com/lesumhui/ai-staff-studio-releases)） |
|---|---|---|
| **协议与授权** | AGPL-3.0 开源（二次商用/闭源分发需购买商业授权） | 商业授权 **¥99 / 年**（原价 ¥299 / 年，注册送 24h 体验） |
| **MCP 工具开发模板** | ✅ 完整零依赖 JSON-RPC 2.0 MCP Server 示例 + 自动化测试 | ✅ 内置 74+ 工作台 MCP 工具 + 一键接入自定义 MCP |
| **Skill 技能与工作流模板** | ✅ `SKILL.md` 规范模板 + 工作流 JSON 模板 | ✅ 技能市场 / 技能自进化 / 定时心跳 / 编排引擎 |
| **灵感工作台 & 一键成稿** | —（仅文档规范） | ✅ 热点雷达 / 任意网页转 RSS / 风格复刻 / 一键成图文与分镜 |
| **AI 员工 & 多 Agent 房间** | — | ✅ 私聊 / 会议房间 / 任务板 + 16+ 外部 CLI 接入（保留 CLI 原生模型） |
| **飞书长连接双向同步** | — | ✅ 免公网回调，飞书 ↔ 桌面端总助手实时双向同步 |
| **AI 客服 / 电商 / 短剧 Pro** | — | ✅ 全链路商业模块 + 内置多标签侧栏浏览器 + `yt-dlp` 下载器 |
| **API 接入服务（可选单独购买）** | 支持自接任意 OpenAI 兼容接口 | 可单独购买 **¥99 / 月**（含 MiniMax H3 100 秒 720P + 5 小时/周/月流量），也支持自定义 API |

---

## 3 分钟快速开始（运行并测试扩展模板）

要求：Node.js `>= 20`（零第三方 npm 依赖）。

```bash
# 1. 运行内置自动化测试（验证 MCP Server 握手与工具调用 + Skill 规范 + 工作流模板）
npm test

# 2. 启动示例 MCP Server（stdio 模式）
node examples/mcp-server/index.mjs
```

### 将示例 MCP 接入 AI 员工 STUDIO

1. 打开 **AI 员工 STUDIO**（DSH 插件版或桌面独立版）→ 左侧 **「扩展 → MCP / 连接器」**；
2. 新建 `stdio` 连接器：
   - **命令**：`node`
   - **参数**：`<你的路径>/examples/mcp-server/index.mjs`
3. 点击 **「测试连接」**，即可看到 `hello_studio`、`word_count`、`headline_score` 三个工具并立即可供总助手和所有 AI 员工调用。

更多开发说明：
- [MCP 扩展开发指南](./docs/MCP-DEVELOPMENT.md)
- [Skill 技能编写与上架指南](./docs/SKILL-DEVELOPMENT.md)

---

## 下载 Pro 商业授权版 & 联系方式

- **Pro 商业发行仓库（GitHub Releases）**：https://github.com/lesumhui/ai-staff-studio-releases
- **官网与 OPC 扩展库（新用户注册送 24h 全功能体验）**：https://opc.gz009.com
- **平台 API 控制台**：https://api.gz009.com
- **商业授权（¥99/年） / API 套餐（¥99/月） / 商务合作（电话 & 微信同号）**：`13434766665`

---

## 双重许可说明（Dual Licensing）

1. 本仓库内的文档、MCP 模板、Skill 模板与示例代码采用 **GNU AGPL-3.0** 协议开源（见 [LICENSE](./LICENSE)）。
2. 若您希望在闭源商业产品、SaaS 服务或企业内部专有系统中使用本项目或完整工作台，请联系 `13434766665` 或访问 `https://opc.gz009.com` 获取商业授权。
