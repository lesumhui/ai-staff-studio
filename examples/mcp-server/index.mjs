#!/usr/bin/env node
/**
 * AI 员工 STUDIO · 零依赖标准 MCP Server 示例（stdio JSON-RPC 2.0）
 *
 * 提供 3 个可直接接入工作台的演示工具：
 *   1. hello_studio   — 连通性自检
 *   2. word_count     — 中英文稿件字数与口播预计时长估算
 *   3. headline_score — 自媒体标题结构评分与改写建议
 *
 * 协议：AGPL-3.0（商业闭源使用请获取 AI 员工 STUDIO 商业授权：https://opc.gz009.com）
 */
import readline from 'node:readline'

const SERVER_INFO = {
  name: 'ai-staff-studio-example-mcp',
  version: '1.0.0',
}

const TOOLS = [
  {
    name: 'hello_studio',
    description: '测试 MCP 扩展与 AI 员工 STUDIO 的连通性',
    inputSchema: {
      type: 'object',
      properties: {
        name: { type: 'string', description: '称呼（可选）' },
      },
    },
  },
  {
    name: 'word_count',
    description: '统计中英文稿件字数，并按 240 字/分钟估算短视频口播时长',
    inputSchema: {
      type: 'object',
      required: ['text'],
      properties: {
        text: { type: 'string', description: '待统计的文稿正文' },
        wpm: { type: 'number', description: '语速（字/分钟，默认 240）' },
      },
    },
  },
  {
    name: 'headline_score',
    description: '对自媒体标题进行基础可读性与吸引力体检，返回评分和改进要点',
    inputSchema: {
      type: 'object',
      required: ['title'],
      properties: {
        title: { type: 'string', description: '待检测的标题' },
      },
    },
  },
]

function countWords(text, wpm = 240) {
  const clean = String(text || '').trim()
  const cjk = (clean.match(/[\u4e00-\u9fff]/g) || []).length
  const latin = (clean.replace(/[\u4e00-\u9fff]/g, ' ').match(/[A-Za-z0-9_'-]+/g) || []).length
  const total = cjk + latin
  const speed = Math.max(80, Math.min(500, Number(wpm) || 240))
  const seconds = Math.round((total / speed) * 60)
  return { cjk, latin, total, estimatedSeconds: seconds }
}

function scoreHeadline(title) {
  const t = String(title || '').trim()
  let score = 60
  const notes = []
  if (t.length >= 10 && t.length <= 28) {
    score += 15
  } else {
    notes.push('建议长度控制在 10~28 字，手机端封面更易一眼读完')
  }
  if (/\d/.test(t)) {
    score += 10
  } else {
    notes.push('可考虑加入具体数字（如步骤数、时间、结果对比）增强具体感')
  }
  if (/[？?！!：:「」]/.test(t)) {
    score += 10
  } else {
    notes.push('适当使用设问、对比或引号钩子可提升点击率')
  }
  if (/普通人|实战|避坑|指南|复盘|如何|为什么|千万别|一次性/.test(t)) {
    score += 5
  }
  return { title: t, score: Math.min(100, score), notes }
}

function callTool(name, args = {}) {
  if (name === 'hello_studio') {
    const who = String(args.name || '创作者').trim()
    return { ok: true, message: `你好，${who}！AI 员工 STUDIO MCP 扩展连接正常。`, server: SERVER_INFO }
  }
  if (name === 'word_count') {
    return { ok: true, ...countWords(args.text, args.wpm) }
  }
  if (name === 'headline_score') {
    return { ok: true, ...scoreHeadline(args.title) }
  }
  throw new Error(`未知工具：${name}`)
}

function send(msg) {
  process.stdout.write(`${JSON.stringify(msg)}\n`)
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity })
rl.on('line', (line) => {
  const trimmed = line.trim()
  if (!trimmed) return
  let req
  try {
    req = JSON.parse(trimmed)
  } catch {
    return
  }
  const { id, method, params = {} } = req
  if (method === 'notifications/initialized') return
  try {
    if (method === 'initialize') {
      send({
        jsonrpc: '2.0',
        id,
        result: {
          protocolVersion: '2024-11-05',
          capabilities: { tools: {} },
          serverInfo: SERVER_INFO,
        },
      })
      return
    }
    if (method === 'tools/list') {
      send({ jsonrpc: '2.0', id, result: { tools: TOOLS } })
      return
    }
    if (method === 'tools/call') {
      const data = callTool(params.name, params.arguments || {})
      send({
        jsonrpc: '2.0',
        id,
        result: {
          content: [{ type: 'text', text: JSON.stringify(data, null, 2) }],
        },
      })
      return
    }
    send({ jsonrpc: '2.0', id, error: { code: -32601, message: `Method not found: ${method}` } })
  } catch (err) {
    send({ jsonrpc: '2.0', id, error: { code: -32000, message: err?.message || String(err) } })
  }
})
