import { useEffect, useRef, useState } from 'react'
import { Button } from '../../components/ui/Button'
import { hrefs } from '../../lib/hashRoute'
import type { Lesson, PracticeResult } from '../../types/lesson'
import { CompleteSection } from './CompleteSection'
import { IntroSection } from './IntroSection'
import { LessonProgress } from './LessonProgress'
import { LettersSection } from './LettersSection'
import { PracticeSection } from './PracticeSection'
import type { LessonStep } from './steps'

/**
 * One lesson, start to finish. All the state lives here and is deliberately
 * small: which section is showing, the latest practice result, and a counter
 * used to restart practice from scratch.
 */
export function LessonPage({ lesson }: { lesson: Lesson }) {
  const [step, setStep] = useState<LessonStep>('intro')
  const [result, setResult] = useState<PracticeResult | null>(null)
  const [practiceRun, setPracticeRun] = useState(0)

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
    setResult(practiceResult)
    setStep('complete')
  }

  function practiceAgain() {
    setResult(null)
    setPracticeRun((run) => run + 1) // new key => PracticeSection restarts fresh
    setStep('practice')
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <a
        href={hrefs.dashboard}
        className="-ml-3 inline-flex min-h-11 items-center gap-2 rounded-lg px-3 font-semibold hover:bg-surface"
      >
        <span aria-hidden="true">&larr;</span> Back to dashboard
      </a>

      <header className="mt-4">
        <p className="text-sm font-semibold tracking-wide text-secondary-ink uppercase">
          Module {lesson.moduleNumber} &middot; Lesson {lesson.number}
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{lesson.title}</h1>
      </header>

      <div className="mt-8">
        <LessonProgress current={step} onSelect={setStep} />
      </div>

      <div ref={sectionRef} tabIndex={-1} className="mt-10 outline-none">
        {step === 'intro' && <IntroSection intro={lesson.intro} />}
        {step === 'letters' && <LettersSection letters={lesson.letters} />}
        {step === 'practice' && (
          <PracticeSection
            key={practiceRun}
            exercises={lesson.exercises}
            onComplete={finishPractice}
          />
        )}
        {step === 'complete' && result && (
          <CompleteSection
            letters={lesson.letters}
            result={result}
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
