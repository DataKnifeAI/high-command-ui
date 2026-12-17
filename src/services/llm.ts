export class LlmService {
  async executeCommand(userMessage: string): Promise<string> {
    const response = await fetch('/api/command', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt: userMessage }),
    })

    if (!response.ok) {
      let detail = response.statusText
      try {
        const error = await response.json()
        if (typeof error?.detail === 'string') {
          detail = error.detail
        }
      } catch {
        // keep statusText
      }
      throw new Error(detail)
    }

    const data = await response.json()
    if (typeof data?.response !== 'string') {
      throw new Error('Invalid command response')
    }
    return data.response
  }
}
