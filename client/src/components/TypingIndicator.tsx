const TypingIndicator = () => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.bubble}>
        <span className={styles.dot1} />
        <span className={styles.dot2} />
        <span className={styles.dot3} />
      </div>
    </div>
  )
}

const styles = {
  wrapper: 'flex justify-start',
  bubble:
    'bg-zinc-800 border border-zinc-700 rounded-2xl rounded-bl-md px-4 py-3 flex gap-1 items-center',
  dot1: 'w-2 h-2 bg-zinc-500 rounded-full animate-bounce [animation-delay:0ms]',
  dot2: 'w-2 h-2 bg-zinc-500 rounded-full animate-bounce [animation-delay:150ms]',
  dot3: 'w-2 h-2 bg-zinc-500 rounded-full animate-bounce [animation-delay:300ms]',
}

export default TypingIndicator
