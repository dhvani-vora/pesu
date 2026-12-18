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
  // Tamil words can't wrap, so longer ones need a smaller size to fit inside
  // the card on narrow phones. clamp(min, preferred, max) shrinks the text
  // with the screen width, and the sm: sizes apply from 640px up.
  const length = tamil.length
  const tamilSize =
    length > 8
      ? 'text-[clamp(1.5rem,9vw,1.875rem)] sm:text-5xl'
      : length > 4
        ? 'text-[clamp(2.25rem,13vw,3rem)] sm:text-6xl'
        : 'text-5xl sm:text-6xl'

  return (
    <figure className="rounded-3xl border-2 border-line bg-surface p-6 shadow-[0_4px_0_0_var(--color-line)] sm:p-8">
      {label && (
        <figcaption className="text-sm font-semibold tracking-wide text-secondary-ink uppercase">
          {label}
        </figcaption>
      )}
      <TamilText as="p" className={`mt-3 leading-tight font-bold text-ink ${tamilSize}`}>
        {tamil}
      </TamilText>
      <p className="mt-2 text-xl font-semibold text-accent">{transliteration}</p>
      <p className="mt-1 text-ink-muted">{meaning}</p>
    </figure>
  )
}
