import { useState } from 'react'
import { shuffle } from '../../lib/shuffle'
import type { Exercise, PracticeResult } from '../../types/lesson'
import { useLearner } from '../learner/useLearner'
import { MultipleChoiceQuestion } from './MultipleChoiceQuestion'

/** Shuffles question order and answer order so positions can't be memorized. */
function prepareSession(exercises: Exercise[]): Exercise[] {
  return shuffle(exercises).map((exercise) => ({
    ...exercise,
    options: shuffle(exercise.options),
  }))
}

interface PracticeSectionProps {
  lessonId: string
  exercises: Exercise[]
  onComplete: (result: PracticeResult) => void
}

/**
 * Section 3: runs through the exercises one at a time and tracks the score.
 * Correct answers also earn XP (once per question, so replays can't farm it).
 * To run a fresh attempt, the parent remounts this component (via `key`).
 */
export function PracticeSection({ lessonId, exercises, onComplete }: PracticeSectionProps) {
  const { recordCorrectAnswer } = useLearner()
  const [session] = useState(() => prepareSession(exercises))
  const [index, setIndex] = useState(0)
  const [score, setScore] = useState(0)

  const exercise = session[index]
  if (!exercise) {
    return <p className="text-ink-muted">This lesson has no practice questions yet.</p>
  }
  const isLast = index === session.length - 1

  function handleNext(firstTry: boolean) {
    const newScore = score + (firstTry ? 1 : 0)
    if (isLast) {
      onComplete({ total: session.length, firstTryCorrect: newScore })
    } else {
      setScore(newScore)
      setIndex(index + 1)
    }
  }

  return (
    <section aria-labelledby="practice-heading" className="space-y-6">
      <div>
        <h2 id="practice-heading" className="text-2xl font-black tracking-tight sm:text-3xl">
          Practice
        </h2>
        <p className="mt-3 max-w-2xl text-lg text-ink-muted">
          Get a question right on your first try to earn a point. If you miss, you can keep trying.
        </p>
      </div>

      <div className="flex items-center justify-between gap-4 text-sm font-extrabold">
        <p>
          Question {index + 1} of {session.length}
        </p>
        <span aria-hidden="true" className="flex flex-1 justify-center gap-1.5">
          {session.map((q, i) => (
            <span
              key={q.id}
              className={`h-2.5 w-8 rounded-full ${
                i < index ? 'bg-mint' : i === index ? 'bg-ink' : 'bg-line'
              }`}
            />
          ))}
        </span>
        <p>
          Score: {score} / {session.length}
        </p>
      </div>

      {exercise.type === 'multiple-choice' && (
        <MultipleChoiceQuestion
          key={exercise.id}
          exercise={exercise}
          isLast={isLast}
          onSolved={(firstTry) =>
            recordCorrectAnswer(lessonId, exercise.id, firstTry).xpGained
          }
          onNext={handleNext}
        />
      )}
    </section>
  )
}
