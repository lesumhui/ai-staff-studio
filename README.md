<div align="center">
  <h1>AI 员工 STUDIO · 开源扩展生态</h1>
  <h2>双底座 AI 员工工作台的 MCP / Skill / Workflow 开放扩展模板库</h2>
  AGPL-3.0 开源 · 零外部依赖 · 3分钟写好第一个工具 · 一键挂载双底座商业工作台
  <br /><br />
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-AGPL%20v3-blue.svg" alt="AGPL v3" /></a>
  <a href="https://github.com/lesumhui/ai-staff-studio-releases/releases/tag/v3.2.0"><img src="https://img.shields.io/badge/DSH%20%E5%95%86%E4%B8%9A%E7%89%88-v3.2.0-2563eb.svg" alt="DSH Pro" /></a>
  <a href="https://github.com/lesumhui/ai-staff-studio-releases/releases/tag/v4.3.8-standalone"><img src="https://img.shields.io/badge/Pi%20%E7%8B%AC%E7%AB%8B%E7%89%88-v4.3.8-16a34a.svg" alt="Pi Pro" /></a>
  <a href="https://opc.gz009.com"><img src="https://img.shields.io/badge/%E5%95%86%E4%B8%9A%E6%8E%88%E6%9D%83-%C2%A599%2F%E5%B9%B4%20(24h%E5%85%8D%E8%B4%B9%E4%BD%93%E9%AA%8C)-ea580c.svg" alt="¥99/年" /></a>
  <a href="https://gitee.com/lesumhui/ai-staff-studio"><img src="https://img.shields.io/badge/Gitee-%E5%9B%BD%E5%86%85%E9%95%9C%E5%83%8F-c71d23.svg" alt="Gitee" /></a>
</div>

---

- 🐙 **零依赖标准 MCP Server 模板**（纯 Node.js JSON-RPC 2.0 `stdio` 协议，自带 `hello_studio` / `word_count` / `headline_score` 3 个自媒体工具与自动化测试）
- 🧩 **标准 `SKILL.md` 技能模板**（爆款标题教练技能示例，复制即可导入工作台或投稿上架 `opc.gz009.com`）
- 🔁 **可视化工作流 JSON 模板**（选题 → 60 秒口播脚本 → 封面大字与生图 Prompt 标准流水线）
- 🚀 **直连双底座商业工作台**（DSH 插件版 `ai-staff-studio-dsh v3.2.0` + Pi 独立便携版 `v4.3.8`，16 大工作台菜单、74+ 内置工具、16+ 外部 CLI、飞书双向同步开箱即用）
- 🔒 **AGPL-3.0 + Commercial 双重许可**（扩展模板开源学习与共建，商业闭源完整工作台仅 **¥99 / 年**，邮箱注册即送 **24h 全功能免费体验**）

---

## 🎬 产品演示视频（v4.3.8 产品使用说明 · 剧情合成版）

> 先看实机演示，几分钟看懂 **AI 员工 STUDIO** 双底座工作台的完整能力：
>
> - 🚀 **国内高速观看 / 下载（Gitee 源 · 24.3 MB）**：[AI-Staff-Studio-v4.3.8-Demo-Story.mp4](https://gitee.com/lesumhui/ai-staff-studio-releases/releases/download/v4.3.8-standalone/AI-Staff-Studio-v4.3.8-Demo-Story.mp4)
> - 🌍 **全球高速观看 / 下载（GitHub 源 · 24.3 MB）**：[AI-Staff-Studio-v4.3.8-Demo-Story.mp4](https://github.com/lesumhui/ai-staff-studio-releases/releases/download/v4.3.8-standalone/AI-Staff-Studio-v4.3.8-Demo-Story.mp4)

---

## 整体架构与双底座关系

完整商业发行包下载（DSH 插件版 + Pi 独立版）：https://github.com/lesumhui/ai-staff-studio-releases （Gitee 国内高速：https://gitee.com/lesumhui/ai-staff-studio-releases ）

```mermaid
flowchart LR
  subgraph Open["开源扩展层（本仓库 · AGPL-3.0）"]
    MCP["MCP Server 模板<br/>examples/mcp-server/index.mjs"]
    Skill["Skill 技能模板<br/>examples/skills/viral-title-coach/SKILL.md"]
    WF["Workflow 流水线模板<br/>examples/workflows/content-pipeline.template.json"]
  end

  subgraph Pro["AI 员工 STUDIO 商业双底座（¥99/年 · 注册送 24h 体验）"]
    DSH["DSH 插件版 v3.2.0<br/>ai-staff-studio-dsh<br/>自动接管 DSH 底层模型"]
    Pi["Pi 独立便携版 v4.3.8<br/>Electron + Pi 1.10 并发内核<br/>本地 1B 引擎 + 内置 ego"]
  end

  Open -->|"3 分钟一键挂载"| DSH
  Open -->|"3 分钟一键挂载"| Pi
  DSH --> Biz["16 大工作台菜单<br/>灵感/成稿/分发/Flow/AI员工/客服/获客/电商/飞书双向"]
  Pi --> Biz
```

---

## 开源扩展版（本仓库） vs Pro 商业完整版

| 能力维度 | 开源扩展模板（本仓库 · AGPL-3.0） | Pro 商业授权版（¥99 / 年 · [立即下载](https://github.com/lesumhui/ai-staff-studio-releases)） |
|---|---|---|
| **协议与授权** | AGPL-3.0 开源（闭源商用需买商业授权） | **¥99 / 年**（原价 ¥299/年，新用户注册送 **24h 免费体验**） |
| **MCP / Skill / 工作流** | ✅ 完整零依赖模板 + 开发文档 + 自动化测试 | ✅ 内置 **74+ 生产级 MCP 工具** + 技能自进化 + OPC 六大扩展库 |
| **创作四大工作台** | — | ✅ **灵感工作台**（17 平台快搜 + 网页转 RSS）· **创作工作台** · **创作分发** · **Flow/短剧 Pro/自动剪辑** |
| **运营五大工作台** | — | ✅ **内容工作** · **日常排期** · **媒体库**（商汤生图/H3/Sora 视频）· **知识库**（自动注入去重）· **任务管理** |
| **系统七大工作台** | — | ✅ **总助手会话**（飞书双向同步）· **AI 员工**（多 Agent 房间 + 16+ 外部 CLI 原生模型）· **媒体/电商/客服/获客/编排扩展** |
| **API 接入（彻底解耦）** | 支持自接任意 OpenAI 兼容 API | 支持自带任意 API，也支持单购平台 **¥99 / 月包**（MiniMax H3 100 秒 720P + 5 小时/周/月流量，DSH + Pi 共用额度） |

---

## 环境要求

- Node.js **20+**（零第三方 npm 依赖，无需 `npm install` 即可直接跑通测试与 MCP 示例）

---

## 快速安装与运行（3 分钟跑通）

```bash
# 1. 克隆开源扩展仓库（国内推荐 Gitee）
git clone https://gitee.com/lesumhui/ai-staff-studio.git
cd ai-staff-studio

# 2. 运行内置自动化测试（验证 MCP 握手/工具调用 + Skill 规范 + 工作流模板）
npm test

# 3. 启动示例 MCP Server（stdio 模式）
node examples/mcp-server/index.mjs
```

### 挂载进 AI 员工 STUDIO
1. 打开 **AI 员工 STUDIO**（DSH 插件版或 Pi 独立便携版）→ 左侧 **「扩展 → MCP / 连接器」**；
2. 新建 `stdio` 连接器：命令填 `node`，参数填 `<你的路径>/examples/mcp-server/index.mjs`；
3. 点击 **「测试连接」**，看到 `hello_studio`、`word_count`、`headline_score` 三个工具即接入成功，总助手和所有 AI 员工立即可调用！

详细开发指南：
- [MCP 扩展开发与安全接入指南](./docs/MCP-DEVELOPMENT.md)
- [Skill 技能编写与上架 opc.gz009.com 指南](./docs/SKILL-DEVELOPMENT.md)

---

## 商业版下载 / 交流讨论 / 赞赏支持

- **Pro 商业发行库（DSH 插件版 + Pi 独立版）**：[GitHub Releases](https://github.com/lesumhui/ai-staff-studio-releases) ｜ [Gitee 国内高速](https://gitee.com/lesumhui/ai-staff-studio-releases)
- **官网与 OPC 扩展库（新用户注册送 24h 全功能体验）**：https://opc.gz009.com
- **平台 API 控制台**：https://api.gz009.com
- **购买 ¥99/年 授权 · 直播同款咨询 · 进群交流 · 微信/支付宝赞赏（电话 & 微信同号）**：**`13434766665`**

> ☕ **喜欢这个项目？点个 Star ⭐ 收藏不迷路！**  
> 欢迎加微信 **`13434766665`** 进交流群探讨 AI 员工与自媒体自动化实战、领取体验或购买 ¥99/年 正式授权，也欢迎微信 / 支付宝随心赞赏支持作者！

---

## 双重许可说明（AGPL-3.0 + Commercial）

1. 本仓库代码与模板采用 **GNU AGPL-3.0** 协议开源（见 [LICENSE](./LICENSE)）。
2. 如需用于闭源商业产品、SaaS 服务，或购买完整 **AI 员工 STUDIO Pro 商业授权（¥99/年）**，请联系微信 `13434766665` 或访问 `https://opc.gz009.com`。
