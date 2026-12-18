import { toneStyles, type Tone } from '../../lib/tones'

interface ProgressBarProps {
  /** 0 to 1 */
  value: number
  tone?: Tone
  /** Spoken name, e.g. "Level 2 progress" */
  label: string
  /** Spoken value, e.g. "12 of 70 XP" */
  valueText?: string
  className?: string
}

/** A chunky rounded progress bar. */
export function ProgressBar({ value, tone = 'mint', label, valueText, className = 'h-4' }: ProgressBarProps) {
  const percent = Math.round(Math.min(1, Math.max(0, value)) * 100)
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      aria-valuetext={valueText}
      className={`overflow-hidden rounded-full border-2 border-line bg-page ${className}`}
    >
      <div
        className={`h-full rounded-full ${toneStyles[tone].fill}`}
        style={{ width: `${percent}%`, minWidth: percent > 0 ? '0.75rem' : 0 }}
      />
    </div>
  )
}
