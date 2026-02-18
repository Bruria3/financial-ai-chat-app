import { useRef, useEffect } from 'react'
import type { Message } from '../types'
import ChatMessage from './ChatMessage'
import TypingIndicator from './TypingIndicator'
import t from '../locales'

interface ChatWindowProps {
  messages: Message[]
  isLoading: boolean
}

const ChatWindow = ({ messages, isLoading }: ChatWindowProps) => {
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  return (
    <main className={styles.area}>
      <div className={styles.container}>
        {messages.length === 0 && (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>💬</div>
            <h2 className={styles.emptyTitle}>{t.chat.emptyTitle}</h2>
            <p className={styles.emptyText}>{t.chat.emptyText}</p>
          </div>
        )}

        {messages.map((msg) => (
          <ChatMessage key={msg.id} message={msg} />
        ))}

        {isLoading && <TypingIndicator />}

        <div ref={bottomRef} />
      </div>
    </main>
  )
}

const styles = {
  area: 'flex-1 overflow-y-auto flex justify-center px-4 py-6',
  container: 'w-full max-w-2xl flex flex-col gap-4',
  emptyState:
    'flex flex-col items-center justify-center h-full py-32 text-center',
  emptyIcon: 'text-4xl mb-4',
  emptyTitle: 'text-lg font-medium text-zinc-400',
  emptyText: 'text-sm text-zinc-600 mt-1',
}

export default ChatWindow
