/**
 * Placeholder for progress tracking. It deliberately shows an empty state
 * rather than invented numbers: there are no lessons to complete yet.
 * The dashed outline marks it as "not filled in yet".
 */
export function ProgressPanel() {
  return (
    <aside
      aria-labelledby="progress-heading"
      className="h-fit rounded-2xl border border-dashed border-line p-6"
    >
      <h2 id="progress-heading" className="text-xl font-bold">
        Your progress
      </h2>
      <p className="mt-3 text-ink-muted">
        Nothing to track yet. Once lessons go live, this is where you&rsquo;ll see the phrases
        you&rsquo;ve learned and what you can now say in Tamil.
      </p>
    </aside>
  )
}
