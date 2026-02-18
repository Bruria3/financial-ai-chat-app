import t from '../locales'

const ChatHeader = () => {
  return (
    <header className={styles.header}>
      <img src="/logo.png" alt="" className={styles.logo} />
      <div>
        <h1 className={styles.title}>{t.app.title}</h1>
        <p className={styles.subtitle}>{t.app.subtitle}</p>
      </div>
    </header>
  )
}

const styles = {
  header: 'shrink-0 border-b border-zinc-800 px-6 py-4 flex items-center gap-4',
  logo: 'h-12 w-auto object-contain',
  title: 'text-lg font-semibold tracking-tight',
  subtitle: 'text-xs text-zinc-500 mt-0.5',
}

export default ChatHeader
