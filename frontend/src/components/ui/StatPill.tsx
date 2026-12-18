import type { ReactNode } from 'react'
import { toneStyles, type Tone } from '../../lib/tones'

interface StatPillProps {
  icon: ReactNode
  value: string | number
  /** Always spoken/readable, e.g. "day streak" */
  label: string
  tone: Tone
  /** Show only the number on tight screens; the label stays for screen readers. */
  compact?: boolean
}

/** A small badge like "3 day streak" or "40 XP". */
export function StatPill({ icon, value, label, tone, compact = false }: StatPillProps) {
  const style = toneStyles[tone]
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border-2 px-3 py-1 text-sm font-extrabold ${style.soft} ${style.border} ${style.label}`}
    >
      {icon}
      <span className="text-ink">{value}</span>
      <span className={compact ? 'sr-only' : 'font-bold'}>{label}</span>
    </span>
  )
}
