import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import test from 'node:test'

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)))

function rpcCall(child, id, method, params = {}) {
  return new Promise((resolvePromise, rejectPromise) => {
    let buf = ''
    const onData = (chunk) => {
      buf += chunk.toString('utf8')
      const lines = buf.split('\n')
      buf = lines.pop() || ''
      for (const line of lines) {
        if (!line.trim()) continue
        const msg = JSON.parse(line)
        if (msg.id === id) {
          child.stdout.off('data', onData)
          resolvePromise(msg)
        }
      }
    }
    child.stdout.on('data', onData)
    child.once('error', rejectPromise)
    child.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', id, method, params })}\n`)
  })
}

test('示例 MCP Server：initialize / tools/list / tools/call 全链路通过', async (t) => {
  const child = spawn(process.execPath, [resolve(ROOT, 'examples/mcp-server/index.mjs')], {
    stdio: ['pipe', 'pipe', 'pipe'],
  })
  t.after(() => { try { child.kill() } catch {} })

  const init = await rpcCall(child, 1, 'initialize', {})
  assert.equal(init.result.serverInfo.name, 'ai-staff-studio-example-mcp')

  const listed = await rpcCall(child, 2, 'tools/list', {})
  const names = listed.result.tools.map(tool => tool.name)
  assert.deepEqual(names, ['hello_studio', 'word_count', 'headline_score'])

  const wc = await rpcCall(child, 3, 'tools/call', {
    name: 'word_count',
    arguments: { text: '你好世界 AI Staff Studio', wpm: 240 },
  })
  const parsed = JSON.parse(wc.result.content[0].text)
  assert.equal(parsed.ok, true)
  assert.equal(parsed.cjk, 4)
  assert.equal(parsed.latin, 3)

  const hs = await rpcCall(child, 4, 'tools/call', {
    name: 'headline_score',
    arguments: { title: '普通人用 AI 写稿的 3 个避坑指南？' },
  })
  const scored = JSON.parse(hs.result.content[0].text)
  assert.equal(scored.ok, true)
  assert.ok(scored.score >= 90)
})

test('Skill 模板与工作流模板格式合法且无商业密钥', async () => {
  const skill = await readFile(resolve(ROOT, 'examples/skills/viral-title-coach/SKILL.md'), 'utf8')
  assert.match(skill, /^---\r?\nname:\s*viral-title-coach/m)
  assert.match(skill, /description:/m)

  const wf = JSON.parse(await readFile(resolve(ROOT, 'examples/workflows/content-pipeline.template.json'), 'utf8'))
  assert.ok(Array.isArray(wf.steps) && wf.steps.length >= 3)
  assert.ok(!JSON.stringify(wf).includes('sk-'))
})
