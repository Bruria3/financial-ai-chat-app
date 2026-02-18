import type { HTMLAttributes } from 'react'
import t from '../../locales'

interface SpinnerProps extends HTMLAttributes<HTMLDivElement> {
  size?: 'sm' | 'md' | 'lg'
}

const Spinner = ({ size = 'md', className = '', ...rest }: SpinnerProps) => {
  return (
    <div
      role="status"
      aria-label={t.common.loading}
      className={`${sizeClasses[size]} ${baseClass} ${className}`}
      {...rest}
    >
      <span className="sr-only">{t.common.loading}</span>
    </div>
  )
}

const baseClass =
  'inline-block animate-spin rounded-full border-2 border-current border-t-transparent'

const sizeClasses: Record<string, string> = {
  sm: 'h-3.5 w-3.5',
  md: 'h-5 w-5',
  lg: 'h-7 w-7',
}

export default Spinner
