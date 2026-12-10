import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary'

/** Layout and typography shared by every button. */
const base =
  'inline-flex min-h-12 items-center justify-center rounded-xl px-6 font-semibold ' +
  'cursor-pointer disabled:cursor-not-allowed'

/**
 * Color states per variant. Keyboard focus is handled globally in index.css.
 * `disabled:` is listed last on purpose: it must win over hover/active.
 */
const variants: Record<Variant, string> = {
  primary:
    'bg-accent text-on-accent shadow-card hover:bg-accent-hover active:bg-accent-active ' +
    'disabled:bg-surface-strong disabled:text-ink-muted disabled:shadow-none',
  secondary:
    'border border-line bg-surface text-ink hover:bg-surface-strong active:bg-line ' +
    'disabled:border-line disabled:bg-page disabled:text-ink-muted',
}

interface SharedProps {
  /** primary = the main action on a screen; secondary = everything else. */
  variant?: Variant
  children: ReactNode
}

type LinkButtonProps = SharedProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children'> & { href: string }

type ActionButtonProps = SharedProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> & { href?: undefined }

/**
 * A button-looking control. Renders an <a> when given an `href` (navigation)
 * and a real <button> otherwise (actions), because they behave differently
 * for keyboards and screen readers. Only real buttons can be `disabled`.
 */
export function Button(props: LinkButtonProps | ActionButtonProps) {
  const { variant = 'primary', children } = props
  const classes = `${base} ${variants[variant]}`

  if (props.href !== undefined) {
    const { variant: _variant, children: _children, ...anchorProps } = props
    return (
      <a {...anchorProps} className={classes}>
        {children}
      </a>
    )
  }

  const { variant: _variant, children: _children, type = 'button', ...buttonProps } = props
  return (
    <button {...buttonProps} type={type} className={classes}>
      {children}
    </button>
  )
}
