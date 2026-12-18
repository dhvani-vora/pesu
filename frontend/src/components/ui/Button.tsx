import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'reward'
type Size = 'md' | 'sm'

/** Shared shape. Buttons have a chunky bottom edge and press down when clicked. */
const base =
  'inline-flex items-center justify-center rounded-2xl font-extrabold cursor-pointer ' +
  'active:translate-y-[3px] disabled:cursor-not-allowed disabled:translate-y-0'

const sizes: Record<Size, string> = {
  md: 'min-h-12 px-6 text-base',
  sm: 'min-h-10 px-4 text-sm',
}

/**
 * Color states per variant. Keyboard focus is handled globally in index.css.
 * `disabled:` is listed last on purpose: it must win over hover/active.
 */
const variants: Record<Variant, string> = {
  primary:
    'bg-accent text-on-accent shadow-[0_4px_0_0_var(--color-accent-active)] ' +
    'hover:bg-accent-hover active:bg-accent-active active:shadow-[0_1px_0_0_var(--color-accent-active)] ' +
    'disabled:bg-surface-strong disabled:text-ink-muted disabled:shadow-[0_4px_0_0_var(--color-line)]',
  secondary:
    'border-2 border-line bg-page text-ink shadow-[0_4px_0_0_var(--color-line)] ' +
    'hover:bg-surface-strong active:bg-line active:shadow-[0_1px_0_0_var(--color-line)] ' +
    'disabled:bg-page disabled:text-ink-muted',
  reward:
    'bg-sunshine text-ink shadow-[0_4px_0_0_var(--color-sunshine-edge)] ' +
    'hover:brightness-95 active:shadow-[0_1px_0_0_var(--color-sunshine-edge)] ' +
    'disabled:bg-surface-strong disabled:text-ink-muted disabled:shadow-[0_4px_0_0_var(--color-line)]',
}

interface SharedProps {
  /** primary = main action; secondary = everything else; reward = claiming/celebrating. */
  variant?: Variant
  size?: Size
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
  const { variant = 'primary', size = 'md', children } = props
  const classes = `${base} ${sizes[size]} ${variants[variant]}`

  if (props.href !== undefined) {
    const { variant: _v, size: _s, children: _c, ...anchorProps } = props
    return (
      <a {...anchorProps} className={classes}>
        {children}
      </a>
    )
  }

  const { variant: _v, size: _s, children: _c, type = 'button', ...buttonProps } = props
  return (
    <button {...buttonProps} type={type} className={classes}>
      {children}
    </button>
  )
}
