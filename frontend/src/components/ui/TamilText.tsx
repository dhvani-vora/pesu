import type { ElementType, ReactNode } from 'react'

interface TamilTextProps {
  children: ReactNode
  /** The HTML element to render. Defaults to <span>. */
  as?: ElementType
  className?: string
}

/**
 * Wraps Tamil-script text. Always use this for Tamil strings so that:
 *  1. lang="ta" is set, which makes screen readers use a Tamil voice
 *     (instead of mangling it with an English one), and
 *  2. the Tamil font is applied (see `:lang(ta)` in index.css).
 */
export function TamilText({ children, as: Tag = 'span', className }: TamilTextProps) {
  return (
    <Tag lang="ta" className={className}>
      {children}
    </Tag>
  )
}
