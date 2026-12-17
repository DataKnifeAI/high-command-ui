import { afterEach, describe, expect, it, vi } from 'vitest'
import { LlmService } from '../services/llm'

describe('LlmService', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it('posts the prompt to /api/command and returns the model text', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ response: 'DSS over Gaellivare.', model: 'deepseek/deepseek-v4.1-flash-1214' }),
    })
    vi.stubGlobal('fetch', fetchMock)

    const text = await new LlmService().executeCommand('where is the DSS')

    expect(text).toBe('DSS over Gaellivare.')
    expect(fetchMock).toHaveBeenCalledWith('/api/command', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: 'where is the DSS' }),
    })
  })

  it('does not send an API key header', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ response: 'For Super Earth.', model: 'deepseek/deepseek-v4.1-flash-1214' }),
    })
    vi.stubGlobal('fetch', fetchMock)

    await new LlmService().executeCommand('salute')

    const headers = fetchMock.mock.calls[0][1].headers as Record<string, string>
    expect(headers['Authorization']).toBeUndefined()
    expect(headers['x-api-key']).toBeUndefined()
  })

  it('throws when the command endpoint is unavailable', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        statusText: 'Service Unavailable',
        json: async () => ({ detail: 'LLM API key not configured. Set OPENROUTER_API_KEY in environment.' }),
      })
    )

    await expect(new LlmService().executeCommand('status')).rejects.toThrow(/OPENROUTER_API_KEY/)
  })

  it('throws when the command body has no response string', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ model: 'deepseek/deepseek-v4.1-flash-1214' }),
      })
    )

    await expect(new LlmService().executeCommand('status')).rejects.toThrow(/Invalid command response/)
  })
})
