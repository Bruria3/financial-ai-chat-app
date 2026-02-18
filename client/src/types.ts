export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: string
}

export interface ChatRequest {
  messages: { role: string; content: string }[]
}

export interface ChatResponse {
  content?: string
  error?: string
}
