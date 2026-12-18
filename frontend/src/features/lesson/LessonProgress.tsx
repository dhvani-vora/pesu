import { CheckIcon } from '../../components/ui/icons'
import { lessonSteps, type LessonStep } from './steps'

interface LessonProgressProps {
  current: LessonStep
  onSelect: (step: LessonStep) => void
}

/**
 * Progress bar plus a clickable list of sections, so a learner always knows
 * where they are and can jump back to anything they have already seen.
 */
export function LessonProgress({ current, onSelect }: LessonProgressProps) {
  const total = lessonSteps.length
  const isComplete = current === 'complete'
  const stepNumber = isComplete ? total : lessonSteps.findIndex((s) => s.id === current) + 1
  const statusText = isComplete ? 'Lesson complete' : `Step ${stepNumber} of ${total}`
  // The bar shows sections FINISHED, so it only fills completely at the end.
  const finished = isComplete ? total : stepNumber - 1
  const percent = Math.round((finished / total) * 100)

  return (
    <div>
      <p className="text-sm font-extrabold">{statusText}</p>
      <div
        role="progressbar"
        aria-label="Lesson progress"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={finished}
        aria-valuetext={statusText}
        className="mt-2 h-4 overflow-hidden rounded-full border-2 border-line bg-page"
      >
        <div
          className="h-full rounded-full bg-mint"
          style={{ width: `${percent}%`, minWidth: percent > 0 ? '0.75rem' : 0 }}
        />
      </div>

      <nav aria-label="Lesson sections" className="mt-4">
        <ol className="grid grid-cols-3 gap-2">
          {lessonSteps.map((step, index) => {
            const isCurrent = step.id === current
            const isDone = isComplete || index + 1 < stepNumber
            const circle = isDone
              ? 'bg-mint text-ink'
              : isCurrent
                ? 'bg-ink text-page'
                : 'bg-surface-strong text-ink-muted'
            return (
              <li key={step.id}>
                <button
                  type="button"
                  onClick={() => onSelect(step.id)}
                  aria-current={isCurrent ? 'step' : undefined}
                  className={`flex min-h-12 w-full cursor-pointer flex-col items-center gap-1 rounded-2xl border-2 px-2 py-2 text-sm font-extrabold sm:flex-row sm:gap-3 sm:px-4 ${
                    isCurrent
                      ? 'border-mint-edge bg-mint-soft shadow-[0_3px_0_0_var(--color-mint-edge)]'
                      : 'border-line bg-page hover:bg-surface-strong active:bg-line'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-black ${circle}`}
                  >
                    {isDone ? <CheckIcon className="h-4 w-4" /> : index + 1}
                  </span>
                  <span>
                    {step.label}
                    {isDone && <span className="sr-only"> (completed)</span>}
                  </span>
                </button>
              </li>
            )
          })}
        </ol>
      </nav>
    </div>
  )
}
