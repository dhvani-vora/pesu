import { Button } from '../../components/ui/Button'
import { TamilText } from '../../components/ui/TamilText'
import { hrefs } from '../../lib/hashRoute'
import type { LetterCard, PracticeResult } from '../../types/lesson'

interface CompleteSectionProps {
  letters: LetterCard[]
  result: PracticeResult
  onPracticeAgain: () => void
  onReview: () => void
}

/** The end screen: score, a recap of the letters, and where to go next. */
export function CompleteSection({
  letters,
  result,
  onPracticeAgain,
  onReview,
}: CompleteSectionProps) {
  const perfect = result.firstTryCorrect === result.total

  return (
    <section aria-labelledby="complete-heading" className="space-y-10">
      <div className="rounded-3xl border border-line bg-surface p-8 text-center shadow-card sm:p-12">
        <p className="text-sm font-semibold tracking-wide text-success uppercase">
          Lesson complete
        </p>
        <h2 id="complete-heading" className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          {perfect ? 'Perfect score!' : 'Nice work!'}
        </h2>
        <p className="mt-6 text-6xl font-bold">
          {result.firstTryCorrect}
          <span className="text-ink-muted"> / {result.total}</span>
        </p>
        <p className="mt-2 font-semibold text-ink-muted">correct on the first try</p>
        <p className="mx-auto mt-6 max-w-md text-lg">
          {perfect
            ? 'You recognized every letter on the first try.'
            : 'You got there in the end. Another round will help the shapes stick.'}
        </p>
      </div>

      <div>
        <h3 className="text-xl font-bold">Letters you met</h3>
        <ul className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {letters.map((letter) => (
            <li
              key={letter.id}
              className="rounded-2xl border border-line bg-surface p-4 text-center"
            >
              <TamilText as="p" className="text-4xl leading-normal font-bold">
                {letter.tamil}
              </TamilText>
              <p className="mt-1 font-semibold text-accent">{letter.transliteration}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-wrap gap-3">
        <Button href={hrefs.dashboard}>Back to dashboard</Button>
        <Button variant="secondary" onClick={onPracticeAgain}>
          Practice again
        </Button>
        <Button variant="secondary" onClick={onReview}>
          Review the letters
        </Button>
      </div>
    </section>
  )
}
