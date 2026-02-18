import {
  forwardRef,
  type InputHTMLAttributes,
  type ReactNode,
  useId,
} from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  helperText?: string
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  fullWidth?: boolean
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      helperText,
      leftIcon,
      rightIcon,
      fullWidth = true,
      className = '',
      id: externalId,
      ...rest
    },
    ref,
  ) => {
    const generatedId = useId()
    const id = externalId ?? generatedId

    return (
      <div className={fullWidth ? 'w-full' : ''}>
        {label && (
          <label htmlFor={id} className={styles.label}>
            {label}
          </label>
        )}

        <div className={styles.inputWrapper}>
          {leftIcon && <span className={styles.leftIcon}>{leftIcon}</span>}

          <input
            ref={ref}
            id={id}
            className={`${baseInputClass} ${leftIcon ? 'pl-10' : ''} ${rightIcon ? 'pr-10' : ''} ${error ? errorClass : normalClass} ${className}`}
            aria-invalid={!!error}
            aria-describedby={error ? `${id}-error` : helperText ? `${id}-helper` : undefined}
            {...rest}
          />

          {rightIcon && <span className={styles.rightIcon}>{rightIcon}</span>}
        </div>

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

Input.displayName = 'Input'

const baseInputClass =
  'w-full rounded-xl border bg-zinc-800 px-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 outline-none transition focus:ring-1'

const normalClass =
  'border-zinc-700 focus:border-violet-500 focus:ring-violet-500'

const errorClass =
  'border-red-500 focus:border-red-500 focus:ring-red-500'

const styles = {
  label: 'block mb-1.5 text-sm font-medium text-zinc-300',
  inputWrapper: 'relative',
  leftIcon:
    'absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 [&>svg]:h-4 [&>svg]:w-4',
  rightIcon:
    'absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 [&>svg]:h-4 [&>svg]:w-4',
  error: 'mt-1.5 text-xs text-red-400',
  helper: 'mt-1.5 text-xs text-zinc-500',
}

export default Input
