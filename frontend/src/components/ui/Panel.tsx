import type { ElementType, ReactNode } from 'react'
import { toneStyles, type Tone } from '../../lib/tones'

interface PanelProps {
  tone?: Tone
  /** The chunky bottom edge that makes panels feel like game pieces. */
  edge?: boolean
  as?: ElementType
  className?: string
  children: ReactNode
}

/** A rounded, colored surface. Use different tones so screens don't look uniform. */
export function Panel({ tone = 'neutral', edge = true, as: Tag = 'div', className = '', children }: PanelProps) {
  const style = toneStyles[tone]
  return (
    <Tag
      className={`rounded-3xl border-2 ${style.soft} ${style.border} ${edge ? style.edge : ''} ${className}`}
    >
      {children}
    </Tag>
  )
}
