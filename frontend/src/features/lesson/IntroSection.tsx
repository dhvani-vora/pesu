import { PhraseCard } from '../../components/ui/PhraseCard'
import { TamilText } from '../../components/ui/TamilText'
import type { LessonIntro } from '../../types/lesson'
import { useLearner } from '../learner/useLearner'
import { LessonCoach } from './LessonCoach'

/** Section 1: what vowels are, the Tamil term for them, and what's coming. */
export function IntroSection({ intro }: { intro: LessonIntro }) {
  const { state } = useLearner()
  const focus = new Set(intro.overview.focus)

  return (
    <section aria-labelledby="intro-heading" className="space-y-10">
      <LessonCoach expression="happy">
        Vanakkam! I&rsquo;m {state.companionName}. Let&rsquo;s meet the Tamil vowels together.
      </LessonCoach>

      <div>
        <h2 id="intro-heading" className="text-2xl font-black tracking-tight sm:text-3xl">
          {intro.heading}
        </h2>
        <p className="mt-3 max-w-2xl text-lg text-ink-muted">{intro.lead}</p>
      </div>

      <div className="max-w-xl">
        <PhraseCard
          label="Key term"
          tamil={intro.keyTerm.tamil}
          transliteration={intro.keyTerm.transliteration}
          meaning={intro.keyTerm.meaning}
        />
      </div>

      <div>
        <ul aria-label={intro.overview.label} className="grid grid-cols-6 gap-2 sm:grid-cols-12">
          {intro.overview.letters.map((letter) => (
            <li
              key={letter}
              className={`flex aspect-square items-center justify-center rounded-xl border-2 text-2xl ${
                focus.has(letter)
                  ? 'border-mint-edge bg-mint font-bold text-ink shadow-[0_3px_0_0_var(--color-mint-edge)]'
                  : 'border-line text-ink-muted'
              }`}
            >
              <TamilText>{letter}</TamilText>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm font-bold text-ink-muted">{intro.overview.caption}</p>
      </div>

      <p className="max-w-2xl text-lg">{intro.closing}</p>
    </section>
  )
}
