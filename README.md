# AI 员工 STUDIO · 开源生态与扩展开发仓库（AGPL-3.0 · Open-Core）

[![License: AGPL v3](https://img.shields.io/badge/License-AGPL%20v3-blue.svg)](./LICENSE)
[![DSH Pro Release](https://img.shields.io/badge/DSH%20%E5%95%86%E4%B8%9A%E7%89%88-v3.2.0-2563eb.svg)](https://github.com/lesumhui/ai-staff-studio-releases/releases/tag/v3.2.0)
[![Pi Standalone](https://img.shields.io/badge/Pi%20%E7%8B%AC%E7%AB%8B%E7%89%88-v4.3.8-16a34a.svg)](https://github.com/lesumhui/ai-staff-studio-releases/releases/tag/v4.3.8-standalone)
[![Commercial License](https://img.shields.io/badge/%E4%BD%BF%E7%94%A8%E6%8E%88%E6%9D%83-%C2%A599%2F%E5%B9%B4-ea580c.svg)](https://opc.gz009.com)
[![Gitee Mirror](https://img.shields.io/badge/Gitee-%E5%9B%BD%E5%86%85%E9%95%9C%E5%83%8F-c71d23.svg)](https://gitee.com/lesumhui/ai-staff-studio)

> **一套真正落地生产力的「双底座 AI 员工团队工作台」开放扩展生态！**  
> 本仓库采用 **AGPL-3.0** 协议开源，面向开发者提供 **零依赖标准 MCP Server 模板、Skill 技能规范、工作流 JSON 模板与接入文档**。  
> 想要直接开箱使用完整桌面工作台（16 大业务菜单 + 74+ 内置工具 + 16+ 外部 CLI 调度 + 飞书双向同步 + AI 客服/电商/短剧 Pro）？前往 [**商业授权发行仓库**](https://github.com/lesumhui/ai-staff-studio-releases) 免费下载，**注册即送 24 小时全功能体验，正式授权仅 ¥99 / 年（每天不到 3 毛钱）**！

---

## 一、整体架构与双底座设计思路

**AI 员工 STUDIO** 创新采用 **「双底座同构 + 开放扩展层」** 架构，让个人创作者、一人公司和开发者团队按需选择运行环境：

```mermaid
flowchart LR
  subgraph Open["开源扩展层（本仓库 · AGPL-3.0）"]
    MCP["自定义 MCP Server<br/>stdio / HTTP JSON-RPC 2.0"]
    Skill["Skill 技能包<br/>SKILL.md 规范"]
    WF["Workflow 工作流模板<br/>JSON 流水线"]
  end

  subgraph Core["商业工作台双底座（ai-staff-studio-releases）"]
    DSH["DSH 插件版 v3.2.0<br/>ai-staff-studio-dsh<br/>自动接管 DSH 底层模型"]
    Pi["Pi 独立便携版 v4.3.8<br/>Electron + Pi 1.10 内核<br/>本地 1B 引擎 + 内置 ego"]
  end

  Open -->|"3 分钟一键挂载"| DSH
  Open -->|"3 分钟一键挂载"| Pi
  DSH --> Biz["16 大工作台菜单<br/>灵感/成稿/分发/Flow/AI员工/客服/获客/电商/飞书双向"]
  Pi --> Biz
```

### 核心设计哲学
1. **双底座共存、体验统一**：DSH 插件版（27.7 MB）深度融入 DeepSeek Harness 生态并自动同步覆盖底层 LLM 配置；Pi 独立版（v4.3.8）免装 DSH 解压即用，支持多 AI 员工真并发与本地 1B 轻模型引擎。
2. **使用授权与 API 彻底分离**：软件授权 **¥99 / 年**（不含 API 绑架），可免费接入你自己的任何 OpenAI 兼容模型，也可按需单购平台 **¥99 / 月包**（含 MiniMax H3 100 秒 720P + 5 小时/周/月流量，双端共用额度）。
3. **外部 CLI 坚持原生模型**：接入 Claude Code / OpenCode / Codex / Gemini CLI / WorkBuddy (CodeBuddy) / Antigravity 等 16+ CLI 时，绝不用工作台模型去覆盖它们，保留各家 CLI 最强原生能力与登录态。
4. **本地隐私优先**：业务数据、知识库、密钥（`0600`）全部存在本机，扩展协议完全标准透明。

---

## 二、开源扩展库（本仓库） vs Pro 商业完整版功能对比

| 板块 / 能力 | 开源扩展模板（本仓库 · AGPL-3.0） | Pro 商业授权版（¥99/年 · [去下载](https://github.com/lesumhui/ai-staff-studio-releases)） |
|---|---|---|
| **MCP 扩展模板** | ✅ 零依赖 JSON-RPC 2.0 MCP Server + 自动化测试 | ✅ 内置 **74+ 生产级 MCP 工具** + 可视化连接器市场 |
| **Skill 与工作流模板** | ✅ `SKILL.md` 与工作流 JSON 规范模板 | ✅ **技能进化** + **OPC 六大扩展库**一键安装 + 定时心跳 |
| **创作四大工作台** | — | ✅ **灵感工作台**（17 平台快搜 + 网页转 RSS）· **创作工作台** · **创作分发** · **Flow/短剧 Pro/自动剪辑** |
| **运营五大工作台** | — | ✅ **内容工作** · **日常排期** · **媒体库**（商汤生图/Sora/H3 视频）· **知识库**（自动注入去重）· **任务管理** |
| **系统七大工作台** | — | ✅ **总助手会话**（飞书长连接双向同步）· **AI 员工**（多 Agent 房间 + 16+ CLI）· **媒体工作台** · **电商工作台** · **AI 客服** · **AI 获客** · **编排与扩展** |
| **全局效率工具** | — | ✅ 全局多标签侧栏浏览器（网页一键转 RSS）+ 总助手常驻抽屉 + 内置 `yt-dlp` 下载器 |

---

## 三、3 分钟上手：跑通并挂载你的第一个扩展

要求：Node.js `>= 20`（零第三方依赖）。

```bash
# 1. 运行内置自动化测试（实测 MCP Server 握手、工具调用、Skill 与工作流模板校验）
npm test

# 2. 启动示例 MCP Server（stdio 模式）
node examples/mcp-server/index.mjs
```

### 一键挂载进 AI 员工 STUDIO
1. 打开 **AI 员工 STUDIO**（DSH 插件版或 Pi 独立版）→ 左侧 **「扩展 → MCP / 连接器」**；
2. 添加 `stdio` 连接器：命令填 `node`，参数填 `<你的路径>/examples/mcp-server/index.mjs`；
3. 点击 **「测试连接」**，即可看到总助手和所有 AI 员工直接调用你的自定义工具！

详细开发文档：
- [MCP 扩展开发与安全接入指南](./docs/MCP-DEVELOPMENT.md)
- [Skill 技能编写与上架 opc.gz009.com 指南](./docs/SKILL-DEVELOPMENT.md)

---

## 四、下载 Pro 商业版 · 领取 24h 免费体验 · 赞赏支持

- **Pro 商业发行库（DSH 插件版 + Pi 独立版）**：[GitHub Releases](https://github.com/lesumhui/ai-staff-studio-releases) ｜ [Gitee 国内高速源](https://gitee.com/lesumhui/ai-staff-studio-releases)
- **官网与扩展库（新用户注册送 24h 全功能体验）**：https://opc.gz009.com
- **平台 API 控制台（¥99/月可选）**：https://api.gz009.com
- **商业授权（¥99/年） / 商务合作 / 微信赞赏（电话 & 微信同号）**：**`13434766665`**

> ☕ **支持开源与持续迭代**：如果本扩展模板或 AI 员工 STUDIO 帮到你省下了时间、赚到了钱，欢迎点个 **Star ⭐**，或加微信 **`13434766665`** 交流实战、体验商业版，也欢迎微信 / 支付宝随心赞赏支持作者！

---

## 双重许可说明（AGPL-3.0 + Commercial）

1. 本仓库内所有扩展模板、示例代码与文档采用 **GNU AGPL-3.0** 协议开源（见 [LICENSE](./LICENSE)）。
2. 如需将本仓库代码用于闭源商业产品、SaaS 服务，或购买完整 **AI 员工 STUDIO Pro 商业授权（¥99/年）**，请联系微信 `13434766665` 或访问 `https://opc.gz009.com`。
