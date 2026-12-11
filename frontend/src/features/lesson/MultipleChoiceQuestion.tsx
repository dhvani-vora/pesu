import { useState } from 'react'
import { Button } from '../../components/ui/Button'
import { TamilText } from '../../components/ui/TamilText'
import type { MultipleChoiceExercise } from '../../types/lesson'

interface MultipleChoiceQuestionProps {
  exercise: MultipleChoiceExercise
  isLast: boolean
  /** Called when the learner moves on. `firstTry` is true if they never got it wrong. */
  onNext: (firstTry: boolean) => void
}

/**
 * One multiple-choice question.
 *
 * How answering works: tapping a wrong option marks it and locks it out, and
 * the learner simply picks again (that is the "try again"). Tapping the right
 * option ends the question and reveals "Next". Only a question answered
 * correctly with zero wrong picks counts toward the score.
 *
 * The parent gives this component a `key`, so each question starts fresh.
 */
export function MultipleChoiceQuestion({ exercise, isLast, onNext }: MultipleChoiceQuestionProps) {
  const [wrongIds, setWrongIds] = useState<string[]>([])
  const [solved, setSolved] = useState(false)

  const promptId = `${exercise.id}-prompt`
  const correctOption = exercise.options.find((o) => o.id === exercise.correctOptionId)

  function choose(optionId: string) {
    if (solved || wrongIds.includes(optionId)) return // already locked
    if (optionId === exercise.correctOptionId) {
      setSolved(true)
    } else {
      setWrongIds([...wrongIds, optionId])
    }
  }

  return (
    <div className="rounded-3xl border border-line bg-surface p-6 shadow-card sm:p-8">
      <p id={promptId} className="text-lg font-semibold">
        {exercise.prompt}
      </p>
      <TamilText as="p" className="my-6 text-center text-7xl font-bold sm:text-8xl">
        {exercise.tamil}
      </TamilText>

      <div role="group" aria-labelledby={promptId} className="grid gap-3 sm:grid-cols-3">
        {exercise.options.map((option) => {
          const isWrong = wrongIds.includes(option.id)
          const isCorrect = solved && option.id === exercise.correctOptionId
          const isLocked = isWrong || solved
          const style = isCorrect
            ? 'border-success bg-success text-on-success cursor-default'
            : isWrong
              ? 'border-accent bg-page text-accent cursor-not-allowed'
              : solved
                ? 'border-line bg-page text-ink-muted cursor-not-allowed'
                : 'border-line bg-page text-ink cursor-pointer hover:bg-surface-strong active:bg-line'
          return (
            <button
              key={option.id}
              type="button"
              // aria-disabled (not `disabled`) keeps keyboard focus on the button.
              aria-disabled={isLocked && !isCorrect ? true : undefined}
              onClick={() => choose(option.id)}
              className={`flex min-h-20 flex-col items-center justify-center rounded-2xl border-2 px-4 py-3 ${style}`}
            >
              <span className="text-3xl font-bold">{option.label}</span>
              {isWrong && <span className="text-sm font-semibold">Not quite</span>}
              {isCorrect && <span className="text-sm font-semibold">Correct</span>}
            </button>
          )
        })}
      </div>

      {/* Always present so screen readers announce changes inside it. */}
      <div role="status" aria-live="polite" className="mt-6">
        {solved && correctOption && (
          <p className="rounded-xl border-l-4 border-success bg-page p-4">
            <strong>Correct!</strong> <TamilText className="font-bold">{exercise.tamil}</TamilText>{' '}
            is &ldquo;{correctOption.label}&rdquo;. {exercise.explanation}
          </p>
        )}
        {!solved && wrongIds.length > 0 && (
          <p className="rounded-xl border-l-4 border-accent bg-page p-4">
            <strong>Not quite.</strong> Look at the letter again and try another answer.
          </p>
        )}
      </div>

      {solved && (
        <div className="mt-6 flex justify-end">
          {/* autoFocus: after a correct answer, keyboard users land on "Next". */}
          <Button autoFocus onClick={() => onNext(wrongIds.length === 0)}>
            {isLast ? 'See results' : 'Next question'}
          </Button>
        </div>
      )}
    </div>
  )
}
