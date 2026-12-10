import { Button } from '../../components/ui/Button'
import { PhraseCard } from '../../components/ui/PhraseCard'

/** The first thing a visitor sees: the promise, plus a taste of the teaching style. */
export function Hero() {
  return (
    <section aria-labelledby="hero-heading">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-24 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold tracking-wide text-secondary-ink uppercase">
            Tamil for beginners
          </p>
          <h1
            id="hero-heading"
            className="mt-4 text-4xl leading-tight font-bold tracking-tight sm:text-5xl lg:text-6xl"
          >
            Don&rsquo;t just learn Tamil.{' '}
            <span className="underline decoration-secondary decoration-4 underline-offset-8">
              Use it.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ink-muted">
            Pesu is for those who grew up around Tamil but never learned to speak it. Start with
            everyday spoken Tamil, with the script introduced alongside it, one small step at a
            time.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="#path">See the learning path</Button>
            <Button href="#how" variant="secondary">
              How Pesu works
            </Button>
          </div>
        </div>

        <PhraseCard
          label="Every phrase, three ways"
          tamil="வணக்கம்"
          transliteration="vanakkam"
          meaning="Hello"
        />
      </div>
    </section>
  )
}
