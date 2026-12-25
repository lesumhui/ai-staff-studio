# Skill 技能编写与上架指南

Skill 是面向 AI 员工的轻量级能力说明书（标准 `SKILL.md` 格式），可按需注入到总助手或指定 AI 员工的上下文中。

## 1. 目录与 Frontmatter 规范

```text
your-skill-slug/
└── SKILL.md
```

`SKILL.md` 顶部使用 YAML Frontmatter 声明元信息（参考 [examples/skills/viral-title-coach/SKILL.md](../examples/skills/viral-title-coach/SKILL.md)）：

```yaml
---
name: your-skill-slug
description: 一句话说明这个技能什么时候触发、解决什么问题
version: 1.0.0
author: Your Name
tags:
  - media
---
```

## 2. 编写原则
- **指令具体、可验收**：明确输入条件、输出格式与禁止事项，篇幅尽量控制在 300~800 字内避免占满上下文；
- **不包含密钥或硬编码本机路径**；
- 编写完成后可直接在 AI 员工 STUDIO 的 **「扩展 → 技能」** 导入测试，也可投稿上架至 **OPC 扩展库（https://opc.gz009.com）**。
