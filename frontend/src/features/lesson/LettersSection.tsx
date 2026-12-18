import { Panel } from '../../components/ui/Panel'
import { PhraseCard } from '../../components/ui/PhraseCard'
import { TamilText } from '../../components/ui/TamilText'
import type { LetterCard, VowelLength } from '../../types/lesson'
import { LessonCoach } from './LessonCoach'

const lengthLabel: Record<VowelLength, string> = {
  short: 'Short vowel',
  long: 'Long vowel',
}

/** Traditional teaching: a short vowel lasts 1 beat, a long vowel 2. */
const beats: Record<VowelLength, number> = { short: 1, long: 2 }

/** Section 2: one card per letter, plus a guide to short vs. long. */
export function LettersSection({ letters }: { letters: LetterCard[] }) {
  return (
    <section aria-labelledby="letters-heading" className="space-y-10">
      <LessonCoach expression="curious">
        Say each sound out loud. It really helps it stick!
      </LessonCoach>

      <div>
        <h2 id="letters-heading" className="text-2xl font-black tracking-tight sm:text-3xl">
          Your first {letters.length} vowels
        </h2>
        <p className="mt-3 max-w-2xl text-lg text-ink-muted">
          Look at each shape and say the sound out loud. Notice which vowels are short and which are
          long.
        </p>
      </div>

      <ul className="grid gap-5 md:grid-cols-3">
        {letters.map((letter) => (
          <li key={letter.id} className="grid">
            <PhraseCard
              label={lengthLabel[letter.length]}
              tamil={letter.tamil}
              transliteration={letter.transliteration}
              meaning={letter.explanation}
            />
          </li>
        ))}
      </ul>

      <Panel tone="periwinkle" className="p-6 sm:p-8">
        <h3 className="text-xl font-black">Short vs. long</h3>
        <p className="mt-2 max-w-2xl text-ink-muted">
          Tamil cares about how long you hold a vowel. A short vowel lasts 1 beat. A long vowel
          lasts 2 beats.
        </p>
        <ul className="mt-6 space-y-4">
          {letters.map((letter) => {
            const count = beats[letter.length]
            return (
              <li key={letter.id} className="flex items-center gap-3 sm:gap-4">
                <TamilText className="w-11 shrink-0 text-3xl font-bold">{letter.tamil}</TamilText>
                <span className="w-8 shrink-0 font-semibold text-accent">
                  {letter.transliteration}
                </span>
                {/* The bar is a visual aid only; the text beside it says the same thing. */}
                <div aria-hidden="true" className="h-3 flex-1 rounded-full bg-page">
                  <div
                    className={`h-full rounded-full ${
                      letter.length === 'long' ? 'w-full bg-accent' : 'w-1/2 bg-secondary'
                    }`}
                  />
                </div>
                <span className="w-24 shrink-0 text-sm font-semibold text-ink-muted sm:w-32">
                  {count} {count === 1 ? 'beat' : 'beats'}, {letter.length}
                </span>
              </li>
            )
          })}
        </ul>
      </Panel>
    </section>
  )
}
