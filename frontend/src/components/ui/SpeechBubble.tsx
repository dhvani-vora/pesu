import type { ReactNode } from 'react'

interface SpeechBubbleProps {
  children: ReactNode
  /** Which side the little tail points to (where the speaker is). */
  tail?: 'left' | 'bottom' | 'none'
  className?: string
  /** Announce changes to screen readers (for in-lesson reactions). */
  live?: boolean
}

/** A speech bubble for the elephant. */
export function SpeechBubble({ children, tail = 'left', className = '', live = false }: SpeechBubbleProps) {
  return (
    <div
      role={live ? 'status' : undefined}
      aria-live={live ? 'polite' : undefined}
      className={`relative rounded-3xl border-2 border-line bg-page px-5 py-4 font-bold text-ink shadow-[0_4px_0_0_var(--color-line)] ${className}`}
    >
      {tail === 'left' && (
        <span
          aria-hidden="true"
          className="absolute top-1/2 -left-[9px] hidden h-4 w-4 -translate-y-1/2 rotate-45 border-b-2 border-l-2 border-line bg-page sm:block"
        />
      )}
      {tail === 'bottom' && (
        <span
          aria-hidden="true"
          className="absolute -bottom-[9px] left-10 h-4 w-4 rotate-45 border-r-2 border-b-2 border-line bg-page"
        />
      )}
      {children}
    </div>
  )
}
