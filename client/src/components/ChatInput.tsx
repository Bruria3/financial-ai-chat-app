import { useState, type FormEvent, type KeyboardEvent } from 'react'
import { Button, Form, Textarea } from './ui'
import t from '../locales'

interface ChatInputProps {
  onSend: (content: string) => void
  disabled?: boolean
}

const ChatInput = ({ onSend, disabled }: ChatInputProps) => {
  const [value, setValue] = useState('')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const trimmed = value.trim()
    if (!trimmed || disabled) return
    onSend(trimmed)
    setValue('')
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  return (
    <Form onSubmit={handleSubmit} layout="horizontal" gap="sm">
      <div className={styles.textareaWrapper}>
        <Textarea
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={t.chat.inputPlaceholder}
          disabled={disabled}
          autoResize
          maxRows={4}
          fullWidth
        />
      </div>
      <Button
        type="submit"
        variant="primary"
        size="md"
        disabled={disabled || !value.trim()}
        loading={disabled}
      >
        {t.chat.send}
      </Button>
    </Form>
  )
}

const styles = {
  textareaWrapper: 'flex-1 min-w-0',
}

export default ChatInput
