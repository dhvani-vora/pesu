import { useEffect, useRef, useState } from 'react'
import { Button } from '../../components/ui/Button'
import { CloseIcon } from '../../components/ui/icons'
import { hrefs } from '../../lib/hashRoute'
import type { Lesson, PracticeResult } from '../../types/lesson'
import type { ChangeSummary } from '../learner/progress'
import { useLearner } from '../learner/useLearner'
import { CompleteSection } from './CompleteSection'
import { IntroSection } from './IntroSection'
import { LessonProgress } from './LessonProgress'
import { LettersSection } from './LettersSection'
import { PracticeSection } from './PracticeSection'
import type { LessonStep } from './steps'

/**
 * One lesson, start to finish. The lesson's own state is deliberately small:
 * which section is showing, the latest practice result, and a counter used to
 * restart practice from scratch. XP, levels and streaks live in the learner
 * store (features/learner), which this page reports to.
 */
export function LessonPage({ lesson }: { lesson: Lesson }) {
  const { completeLesson, snapshot } = useLearner()
  const [step, setStep] = useState<LessonStep>('intro')
  const [result, setResult] = useState<PracticeResult | null>(null)
  const [summary, setSummary] = useState<ChangeSummary | null>(null)
  const [practiceRun, setPracticeRun] = useState(0)
  // The learner's state before this round, so the celebration can say what changed.
  const [baseline, setBaseline] = useState(() => snapshot())

  // When the section changes, start at the top and move keyboard/screen-reader
  // focus to the new section (skipped on first load).
  const sectionRef = useRef<HTMLDivElement>(null)
  const previousStep = useRef(step)
  useEffect(() => {
    if (previousStep.current === step) return
    previousStep.current = step
    window.scrollTo({ top: 0, behavior: 'instant' })
    sectionRef.current?.focus({ preventScroll: true })
  }, [step])

  function finishPractice(practiceResult: PracticeResult) {
    setSummary(completeLesson(lesson.id, practiceResult.firstTryCorrect, practiceResult.total, baseline))
    setResult(practiceResult)
    setStep('complete')
  }

  function practiceAgain() {
    setResult(null)
    setSummary(null)
    setBaseline(snapshot())
    setPracticeRun((run) => run + 1) // new key => PracticeSection restarts fresh
    setStep('practice')
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-10">
      <a
        href={hrefs.learn}
        className="-ml-3 inline-flex min-h-11 items-center gap-2 rounded-2xl px-3 font-extrabold hover:bg-surface"
      >
        <CloseIcon className="h-5 w-5" /> Exit lesson
      </a>

      <header className="mt-3">
        <p className="text-sm font-extrabold tracking-wide text-mint-ink uppercase">
          Module {lesson.moduleNumber} &middot; Lesson {lesson.number}
        </p>
        <h1 className="mt-1 text-3xl font-black tracking-tight sm:text-4xl">{lesson.title}</h1>
      </header>

      <div className="mt-6">
        <LessonProgress current={step} onSelect={setStep} />
      </div>

      <div ref={sectionRef} tabIndex={-1} className="mt-10 outline-none">
        {step === 'intro' && <IntroSection intro={lesson.intro} />}
        {step === 'letters' && <LettersSection letters={lesson.letters} />}
        {step === 'practice' && (
          <PracticeSection
            key={practiceRun}
            lessonId={lesson.id}
            exercises={lesson.exercises}
            onComplete={finishPractice}
          />
        )}
        {step === 'complete' && result && summary && (
          <CompleteSection
            letters={lesson.letters}
            result={result}
            summary={summary}
            onPracticeAgain={practiceAgain}
            onReview={() => setStep('letters')}
          />
        )}
      </div>

      {/* Section navigation. Practice moves forward by answering questions. */}
      {step !== 'complete' && (
        <div className="mt-10 flex flex-wrap items-center gap-3">
          {step === 'letters' && (
            <Button variant="secondary" onClick={() => setStep('intro')}>
              Back
            </Button>
          )}
          {step === 'practice' && (
            <Button variant="secondary" onClick={() => setStep('letters')}>
              Review the letters
            </Button>
          )}
          {step === 'intro' && (
            <div className="ml-auto">
              <Button onClick={() => setStep('letters')}>Next: The letters</Button>
            </div>
          )}
          {step === 'letters' && (
            <div className="ml-auto">
              <Button onClick={() => setStep('practice')}>Next: Practice</Button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
