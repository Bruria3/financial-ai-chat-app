import ChatInput from './ChatInput'
import t from '../locales'

interface ChatFooterProps {
  onSend: (content: string) => void
  disabled: boolean
}

const ChatFooter = ({ onSend, disabled }: ChatFooterProps) => {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <ChatInput onSend={onSend} disabled={disabled} />
        <p className={styles.cta}>{t.footer.cta}</p>
      </div>
    </footer>
  )
}

const styles = {
  footer: 'shrink-0 border-t border-zinc-800 flex justify-center px-4 py-4',
  inner: 'w-full max-w-2xl flex flex-col gap-2',
  cta: 'text-[11px] text-zinc-500 text-center',
}

export default ChatFooter
