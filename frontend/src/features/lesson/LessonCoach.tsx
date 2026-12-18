import type { ReactNode } from 'react'
import { Mascot } from '../../components/mascot/Mascot'
import { SpeechBubble } from '../../components/ui/SpeechBubble'
import type { MascotExpression } from '../../types/companion'
import { useLearner } from '../learner/useLearner'

/** The elephant beside a speech bubble: the lesson's friendly guide. */
export function LessonCoach({
  expression,
  children,
  live = false,
}: {
  expression: MascotExpression
  children: ReactNode
  /** Announce the message to screen readers when it changes. */
  live?: boolean
}) {
  const { state } = useLearner()
  return (
    <div className="flex items-center gap-3 sm:gap-5">
      <Mascot
        expression={expression}
        outfit={state.outfit}
        className="h-24 w-24 shrink-0 sm:h-28 sm:w-28"
      />
      <SpeechBubble live={live} className="min-w-0 flex-1">
        {children}
      </SpeechBubble>
    </div>
  )
}
