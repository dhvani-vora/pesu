import { useState } from 'react'
import { Button } from '../../components/ui/Button'
import { StarIcon } from '../../components/ui/icons'
import { Panel } from '../../components/ui/Panel'
import { TamilText } from '../../components/ui/TamilText'
import type { MascotExpression } from '../../types/companion'
import type { MultipleChoiceExercise } from '../../types/lesson'
import { LessonCoach } from './LessonCoach'

interface MultipleChoiceQuestionProps {
  exercise: MultipleChoiceExercise
  isLast: boolean
  /**
   * Called once, when the learner finds the right answer. `firstTry` is true
   * if they never got it wrong. Returns the XP earned, so it can be shown.
   */
  onSolved: (firstTry: boolean) => number
  /** Called when the learner moves on. */
  onNext: (firstTry: boolean) => void
}

/**
 * One multiple-choice question.
 *
 * How answering works: tapping a wrong option marks it and locks it out, and
 * the learner simply picks again (that is the "try again"). Tapping the right
 * option ends the question and reveals "Next". Only a question answered
 * correctly with zero wrong picks counts toward the first-try score.
 *
 * The elephant reacts to each step: curious at first, a sad pout after a
 * wrong pick, cheering for a first-try win.
 *
 * The parent gives this component a `key`, so each question starts fresh.
 */
export function MultipleChoiceQuestion({ exercise, isLast, onSolved, onNext }: MultipleChoiceQuestionProps) {
  const [wrongIds, setWrongIds] = useState<string[]>([])
  const [solved, setSolved] = useState(false)
  const [xpGained, setXpGained] = useState(0)

  const promptId = `${exercise.id}-prompt`
  const correctOption = exercise.options.find((o) => o.id === exercise.correctOptionId)
  const firstTry = wrongIds.length === 0

  function choose(optionId: string) {
    if (solved || wrongIds.includes(optionId)) return // already locked
    if (optionId === exercise.correctOptionId) {
      setXpGained(onSolved(firstTry))
      setSolved(true)
    } else {
      setWrongIds([...wrongIds, optionId])
    }
  }

  const mood: MascotExpression = solved ? (firstTry ? 'cheer' : 'happy') : wrongIds.length > 0 ? 'pout' : 'curious'
  const coachLine = solved
    ? firstTry
      ? 'Yes! You knew it straight away!'
      : 'You got it! Great persistence.'
    : wrongIds.length > 0
      ? 'Oops, so close! Take another look.'
      : 'Take your time. You can do this!'

  return (
    <div className="space-y-5">
      <LessonCoach expression={mood}>{coachLine}</LessonCoach>

      <Panel tone="neutral" className="p-6 sm:p-8">
        <p id={promptId} className="text-lg font-extrabold">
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
              ? 'border-mint-edge bg-mint text-ink cursor-default shadow-[0_4px_0_0_var(--color-mint-edge)]'
              : isWrong
                ? 'border-coral-edge bg-coral-soft text-coral-ink cursor-not-allowed'
                : solved
                  ? 'border-line bg-page text-ink-muted cursor-not-allowed'
                  : 'border-line bg-page text-ink cursor-pointer shadow-[0_4px_0_0_var(--color-line)] hover:bg-surface-strong active:translate-y-[3px] active:shadow-[0_1px_0_0_var(--color-line)]'
            return (
              <button
                key={option.id}
                type="button"
                // aria-disabled (not `disabled`) keeps keyboard focus on the button.
                aria-disabled={isLocked && !isCorrect ? true : undefined}
                onClick={() => choose(option.id)}
                className={`flex min-h-20 flex-col items-center justify-center rounded-2xl border-2 px-4 py-3 ${style}`}
              >
                <span className="text-3xl font-black">{option.label}</span>
                {isWrong && <span className="text-sm font-extrabold">Not quite</span>}
                {isCorrect && <span className="text-sm font-extrabold">Correct</span>}
              </button>
            )
          })}
        </div>

        {/* Always present so screen readers announce changes inside it. */}
        <div role="status" aria-live="polite" className="mt-6">
          {solved && correctOption && (
            <p className="rounded-2xl border-l-8 border-mint-edge bg-page p-4">
              <strong>Correct!</strong>{' '}
              <TamilText className="font-bold">{exercise.tamil}</TamilText> is &ldquo;
              {correctOption.label}&rdquo;. {exercise.explanation}{' '}
              {xpGained > 0 ? (
                <span className="ml-1 inline-flex animate-pop items-center gap-1 rounded-full bg-sunshine px-3 py-0.5 font-extrabold whitespace-nowrap">
                  <StarIcon className="h-4 w-4" /> +{xpGained} XP
                </span>
              ) : (
                <span className="text-sm font-bold text-ink-muted">
                  No new XP here, since you&rsquo;ve earned it already. Still great practice!
                </span>
              )}
            </p>
          )}
          {!solved && wrongIds.length > 0 && (
            <p className="rounded-2xl border-l-8 border-coral-edge bg-page p-4">
              <strong>Not quite.</strong> Look at the letter again and try another answer.
            </p>
          )}
        </div>

        {solved && (
          <div className="mt-6 flex justify-end">
            {/* autoFocus: after a correct answer, keyboard users land on "Next". */}
            <Button autoFocus onClick={() => onNext(firstTry)}>
              {isLast ? 'See results' : 'Next question'}
            </Button>
          </div>
        )}
      </Panel>
    </div>
  )
}
