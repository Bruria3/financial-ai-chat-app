import type { Message } from '../types'

interface ChatMessageProps {
  message: Message
}

const ChatMessage = ({ message }: ChatMessageProps) => {
  const isUser = message.role === 'user'

  return (
    <div className={isUser ? styles.rowUser : styles.rowAssistant}>
      <div className={isUser ? styles.bubbleUser : styles.bubbleAssistant}>
        <p className={styles.content}>{message.content}</p>
        <span className={isUser ? styles.timeUser : styles.timeAssistant}>
          {new Date(message.timestamp).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </span>
      </div>
    </div>
  )
}

const styles = {
  rowUser: 'flex justify-end',
  rowAssistant: 'flex justify-start',
  bubbleUser:
    'max-w-[75%] rounded-2xl rounded-br-md px-4 py-3 bg-violet-600 text-white',
  bubbleAssistant:
    'max-w-[75%] rounded-2xl rounded-bl-md px-4 py-3 bg-zinc-800 text-zinc-100 border border-zinc-700',
  content: 'text-sm leading-relaxed whitespace-pre-wrap',
  timeUser: 'block mt-1 text-[10px] text-violet-200',
  timeAssistant: 'block mt-1 text-[10px] text-zinc-500',
}

export default ChatMessage
