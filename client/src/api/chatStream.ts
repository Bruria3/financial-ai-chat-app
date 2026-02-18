/**
 * Stream a chat response from the server and call onChunk for each content delta.
 */
export const streamChat = async (
  messages: { role: string; content: string }[],
  onChunk: (content: string) => void,
): Promise<void> => {
  const res = await fetch('/api/chat/stream', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages }),
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error((err as { error?: string }).error ?? res.statusText)
  }
  const reader = res.body?.getReader()
  if (!reader) throw new Error('No body')
  const decoder = new TextDecoder()
  let buffer = ''
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    buffer += decoder.decode(value, { stream: true })
    const lines = buffer.split('\n')
    buffer = lines.pop() ?? ''
    for (const line of lines) {
      if (line.startsWith('data: ')) {
        const raw = line.slice(6).trim()
        if (raw === '[DONE]') continue
        try {
          const data = JSON.parse(raw) as { content?: string }
          if (typeof data.content === 'string' && data.content) {
            onChunk(data.content)
          }
        } catch {
          // ignore parse errors
        }
      }
    }
  }
}
