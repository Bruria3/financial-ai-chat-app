import { useChat } from './hooks/useChat'
import ChatHeader from './components/ChatHeader'
import ChatWindow from './components/ChatWindow'
import ChatFooter from './components/ChatFooter'

const App = () => {
  const { messages, isLoading, send } = useChat()

  return (
    <div className={styles.layout} dir="rtl">
      <ChatHeader />
      <ChatWindow messages={messages} isLoading={isLoading} />
      <ChatFooter onSend={send} disabled={isLoading} />
    </div>
  )
}

const styles = {
  layout: 'flex flex-col h-screen bg-zinc-950 text-zinc-100',
}

export default App
