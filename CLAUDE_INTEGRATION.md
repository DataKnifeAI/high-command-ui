# LLM integration

Chat turns are `POST /api/command` on High Command API. The API injects
`OPENROUTER_API_KEY`, forces `HIGH_COMMAND_MODEL` (default
`deepseek/deepseek-v4.1-flash-1214`), lists MCP tools, and runs the OpenAI
`tool_calls` loop. The SPA does not hold an inference key.

Fallback model: `HIGH_COMMAND_FALLBACK_MODEL` (default `qwen/qwen4-35b-a3b`)
on retryable OpenRouter errors. Do not use OpenRouter `:free` in production.

`GET /api/config` returns `llmEnabled`. If false, the UI uses keyword matching
against MCP.

Unit tests: `src/test/llm.test.ts`.
