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
  // The bar shows sections FINISHED, so it only fills completely at the end.
  const finished = isComplete ? total : stepNumber - 1
  const percent = Math.round((finished / total) * 100)
  const statusText = isComplete ? 'Lesson complete' : `Step ${stepNumber} of ${total}`

  return (
    <div>
      <p className="text-sm font-semibold">{statusText}</p>
      <div
        role="progressbar"
        aria-label="Lesson progress"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={finished}
        aria-valuetext={statusText}
        className="mt-2 h-2 overflow-hidden rounded-full bg-surface-strong"
      >
        <div className="h-full rounded-full bg-success" style={{ width: `${percent}%` }} />
      </div>

      <nav aria-label="Lesson sections" className="mt-4">
        <ol className="grid grid-cols-3 gap-2">
          {lessonSteps.map((step, index) => {
            const isCurrent = step.id === current
            const isDone = isComplete || index + 1 < stepNumber
            const circle = isDone
              ? 'bg-success text-on-success'
              : isCurrent
                ? 'bg-ink text-page'
                : 'bg-surface-strong text-ink-muted'
            return (
              <li key={step.id}>
                <button
                  type="button"
                  onClick={() => onSelect(step.id)}
                  aria-current={isCurrent ? 'step' : undefined}
                  className={`flex min-h-12 w-full cursor-pointer flex-col items-center gap-1 rounded-xl border px-2 py-2 text-sm font-semibold sm:flex-row sm:gap-3 sm:px-4 ${
                    isCurrent
                      ? 'border-ink bg-surface'
                      : 'border-line hover:bg-surface-strong active:bg-line'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${circle}`}
                  >
                    {isDone ? '✓' : index + 1}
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
