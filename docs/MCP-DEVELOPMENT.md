# MCP 扩展开发与接入指南

AI 员工 STUDIO 支持标准 **MCP（Model Context Protocol）** `stdio` 与 `HTTP` 两种传输协议。开发者可以用任意语言（Node.js / Python / Go）编写自定义 MCP 工具，一键挂载给总助手和所有 AI 员工。

## 1. 最小可用结构

参考本仓库 [examples/mcp-server/index.mjs](../examples/mcp-server/index.mjs)：
- 监听 `stdin` 的按行 JSON-RPC 2.0 消息；
- 实现 3 个标准方法：`initialize`、`tools/list`、`tools/call`；
- 所有调试日志请写到 `stderr`（`console.error`），不要污染 `stdout` 的 JSON-RPC 通道。

## 2. 接入 AI 员工 STUDIO

1. 打开工作台左侧 **「扩展 → MCP / 连接器」**；
2. 点击 **「新增自定义 MCP」**，填入：
   - **传输方式**：`stdio`
   - **启动命令**：`node`
   - **参数**：`<绝对路径>/examples/mcp-server/index.mjs`
3. 点击 **「测试连接」**，确认列出工具清单后即可在对话、AI 员工、房间协作与工作流中使用。

## 3. 安全建议
- 严禁在工具返回值中回传明文 API Key 或密码；
- 涉及文件读写或外部网络请求时，请显式校验路径白名单与 URL 协议（仅允许 `http:` / `https:`）。
