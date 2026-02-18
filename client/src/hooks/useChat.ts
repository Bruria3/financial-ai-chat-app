import { useState, useCallback } from 'react'
import type { Message } from '../types'
import { useSendMessageMutation } from '../store/api/chatApi'
import { generateId } from '../utils/generateId'
import t from '../locales'

export const useChat = () => {
  const [messages, setMessages] = useState<Message[]>([])
  const [sendMessage, { isLoading }] = useSendMessageMutation()

  const send = useCallback(async (content: string) => {
    const userMsg: Message = {
      id: generateId(),
      role: 'user',
      content,
      timestamp: new Date().toISOString(),
    }
    const updatedMessages = [...messages, userMsg]
    setMessages(updatedMessages)

    try {
      const result = await sendMessage({
        messages: updatedMessages.map((m) => ({
          role: m.role,
          content: m.content,
        })),
      }).unwrap()

      const assistantMsg: Message = {
        id: generateId(),
        role: 'assistant',
        content: result.content ?? result.error ?? t.chat.noResponse,
        timestamp: new Date().toISOString(),
      }
      setMessages((prev) => [...prev, assistantMsg])
    } catch {
      const errorMsg: Message = {
        id: generateId(),
        role: 'assistant',
        content: t.chat.connectionError,
        timestamp: new Date().toISOString(),
      }
      setMessages((prev) => [...prev, errorMsg])
    }
  }, [messages, sendMessage])

  return { messages, isLoading, send }
}
