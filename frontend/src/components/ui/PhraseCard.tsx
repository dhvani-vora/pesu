import { TamilText } from './TamilText'

interface PhraseCardProps {
  /** Tamil script, e.g. "வணக்கம்" */
  tamil: string
  /** English-letter spelling of how it sounds (Tanglish), e.g. "vanakkam" */
  transliteration: string
  /** English meaning */
  meaning: string
  /** Small caption shown above the phrase */
  label?: string
}

/**
 * Shows one Tamil phrase three ways: script, transliteration, meaning.
 * This is the basic unit of Pesu's teaching, so lessons and exercises will
 * reuse it. Audio (pronunciation) will be added here later.
 *
 * Colors carry the hierarchy: the Tamil script is the star (bold, primary
 * text color), the Tanglish is the accent color, the English is muted.
 */
export function PhraseCard({ tamil, transliteration, meaning, label }: PhraseCardProps) {
  return (
    <figure className="rounded-3xl border border-line bg-surface p-6 shadow-card sm:p-8">
      {label && (
        <figcaption className="text-sm font-semibold tracking-wide text-secondary-ink uppercase">
          {label}
        </figcaption>
      )}
      <TamilText as="p" className="mt-3 text-5xl leading-tight font-bold text-ink sm:text-6xl">
        {tamil}
      </TamilText>
      <p className="mt-2 text-xl font-semibold text-accent">{transliteration}</p>
      <p className="mt-1 text-ink-muted">{meaning}</p>
    </figure>
  )
}
