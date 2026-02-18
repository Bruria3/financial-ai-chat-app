import { type FormHTMLAttributes, type ReactNode } from 'react'

type Gap = 'none' | 'sm' | 'md' | 'lg'
type Layout = 'vertical' | 'horizontal'

interface FormProps extends FormHTMLAttributes<HTMLFormElement> {
  children: ReactNode
  gap?: Gap
  layout?: Layout
  footer?: ReactNode
}

const Form = ({
  children,
  gap = 'md',
  layout = 'vertical',
  footer,
  className = '',
  ...rest
}: FormProps) => {
  return (
    <form className={`w-full ${className}`} {...rest}>
      <div className={`w-full ${layoutClasses[layout]} ${gapClasses[gap]}`}>
        {children}
      </div>
      {footer && <div className={styles.footer}>{footer}</div>}
    </form>
  )
}

const layoutClasses: Record<Layout, string> = {
  vertical: 'flex flex-col',
  horizontal: 'flex flex-row items-center',
}

const gapClasses: Record<Gap, string> = {
  none: 'gap-0',
  sm: 'gap-2',
  md: 'gap-4',
  lg: 'gap-6',
}

const styles = {
  footer: 'mt-4 flex items-center gap-3',
}

export default Form
