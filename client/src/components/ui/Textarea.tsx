import {
  forwardRef,
  type TextareaHTMLAttributes,
  useId,
  useEffect,
  useRef,
  useCallback,
} from 'react'

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
  helperText?: string
  autoResize?: boolean
  maxRows?: number
  fullWidth?: boolean
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      error,
      helperText,
      autoResize = false,
      maxRows = 6,
      fullWidth = true,
      className = '',
      id: externalId,
      rows = 1,
      onInput,
      ...rest
    },
    ref,
  ) => {
    const generatedId = useId()
    const id = externalId ?? generatedId
    const internalRef = useRef<HTMLTextAreaElement | null>(null)

    const setRefs = useCallback(
      (node: HTMLTextAreaElement | null) => {
        internalRef.current = node
        if (typeof ref === 'function') ref(node)
        else if (ref) ref.current = node
      },
      [ref],
    )

    const resize = useCallback(() => {
      const el = internalRef.current
      if (!autoResize || !el) return
      el.style.height = 'auto'
      const lineHeight = parseInt(getComputedStyle(el).lineHeight || '20', 10)
      const maxHeight = lineHeight * maxRows
      el.style.height = `${Math.min(el.scrollHeight, maxHeight)}px`
    }, [autoResize, maxRows])

    useEffect(() => {
      resize()
    }, [resize, rest.value])

    const handleInput = (e: React.FormEvent<HTMLTextAreaElement>) => {
      resize()
      onInput?.(e)
    }

    return (
      <div className={fullWidth ? 'w-full' : ''}>
        {label && (
          <label htmlFor={id} className={styles.label}>
            {label}
          </label>
        )}

        <textarea
          ref={setRefs}
          id={id}
          rows={rows}
          onInput={handleInput}
          className={`${baseClass} ${autoResize ? 'overflow-hidden' : ''} ${error ? errorClass : normalClass} ${className}`}
          aria-invalid={!!error}
          aria-describedby={
            error ? `${id}-error` : helperText ? `${id}-helper` : undefined
          }
          {...rest}
        />

        {error && (
          <p id={`${id}-error`} className={styles.error}>
            {error}
          </p>
        )}
        {!error && helperText && (
          <p id={`${id}-helper`} className={styles.helper}>
            {helperText}
          </p>
        )}
      </div>
    )
  },
)

Textarea.displayName = 'Textarea'

const baseClass =
  'w-full resize-none rounded-xl border bg-zinc-800 px-4 py-2 text-sm leading-6 text-zinc-100 placeholder-zinc-500 outline-none transition focus:ring-1'

const normalClass =
  'border-zinc-700 focus:border-violet-500 focus:ring-violet-500'

const errorClass = 'border-red-500 focus:border-red-500 focus:ring-red-500'

const styles = {
  label: 'block mb-1.5 text-sm font-medium text-zinc-300',
  error: 'mt-1.5 text-xs text-red-400',
  helper: 'mt-1.5 text-xs text-zinc-500',
}

export default Textarea
