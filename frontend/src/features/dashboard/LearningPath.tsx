import { modules } from '../../data/modules'
import { ModuleCard } from './ModuleCard'

/** The ordered list of modules, from script foundations to real conversations. */
export function LearningPath() {
  return (
    <section id="path" aria-labelledby="path-heading" className="scroll-mt-4">
      <h2 id="path-heading" className="text-2xl font-bold tracking-tight sm:text-3xl">
        Your learning path
      </h2>
      <p className="mt-3 max-w-2xl text-ink-muted">
        Each module ends with something you can actually say or understand, not just a score.
      </p>
      {/* An ordered list because the order matters. */}
      <ol className="mt-8 grid gap-5 sm:grid-cols-2">
        {modules.map((m) => (
          <li key={m.id}>
            <ModuleCard module={m} />
          </li>
        ))}
      </ol>
    </section>
  )
}
