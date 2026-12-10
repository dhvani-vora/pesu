/** Each step of the learning loop has its own brand color. */
type Tone = 'secondary' | 'accent' | 'success'

/** Full class names are written out so Tailwind can detect them. */
const toneStyle: Record<Tone, { badge: string; edge: string }> = {
  secondary: { badge: 'bg-secondary text-on-secondary', edge: 'border-t-secondary' },
  accent: { badge: 'bg-accent text-on-accent', edge: 'border-t-accent' },
  success: { badge: 'bg-success text-on-success', edge: 'border-t-success' },
}

const steps: { title: string; body: string; note: string | null; tone: Tone }[] = [
  {
    title: 'Learn',
    body: 'Short lessons teach everyday spoken Tamil, with the script introduced alongside it.',
    note: null,
    tone: 'secondary', // turmeric
  },
  {
    title: 'Practice',
    body: 'Exercises make you produce Tamil, not just recognize it: matching, fill-in-the-blanks and building sentences.',
    note: null,
    tone: 'accent', // terracotta
  },
  {
    title: 'Use it',
    body: 'Guided conversations are built from the words you have just learned.',
    note: 'Coming in a later milestone',
    tone: 'success', // banana-leaf green
  },
]

/** A three-step summary of the learning loop. */
export function HowItWorks() {
  return (
    <section id="how" aria-labelledby="how-heading" className="scroll-mt-4">
      <h2 id="how-heading" className="text-2xl font-bold tracking-tight sm:text-3xl">
        How Pesu works
      </h2>
      <ol className="mt-8 grid gap-5 md:grid-cols-3">
        {steps.map((step, index) => (
          <li
            key={step.title}
            className={`rounded-2xl border border-t-4 border-line bg-surface p-6 shadow-card ${toneStyle[step.tone].edge}`}
          >
            <p
              aria-hidden="true"
              className={`flex h-9 w-9 items-center justify-center rounded-full font-bold ${toneStyle[step.tone].badge}`}
            >
              {index + 1}
            </p>
            <h3 className="mt-4 text-lg font-bold">{step.title}</h3>
            <p className="mt-1 text-ink-muted">{step.body}</p>
            {step.note && (
              <p className="mt-3 text-sm font-semibold text-secondary-ink">{step.note}</p>
            )}
          </li>
        ))}
      </ol>
    </section>
  )
}
