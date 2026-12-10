import type { CurriculumModule, ModuleStatus } from '../../types/curriculum'

/** Label text for each status. The text (not just color) carries the meaning. */
const statusLabel: Record<ModuleStatus, string> = {
  'in-development': 'Building now',
  planned: 'Planned',
}

const statusStyle: Record<ModuleStatus, string> = {
  'in-development': 'bg-status-building-bg text-status-building-text',
  planned: 'bg-status-planned-bg text-status-planned-text',
}

interface ModuleCardProps {
  module: CurriculumModule
}

/** One step on the learning path. */
export function ModuleCard({ module }: ModuleCardProps) {
  return (
    <article className="flex h-full flex-col gap-3 rounded-2xl border border-line bg-surface p-6 shadow-card">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-ink-muted">Module {module.number}</p>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyle[module.status]}`}
        >
          {statusLabel[module.status]}
        </span>
      </div>
      <h3 className="text-lg font-bold">{module.title}</h3>
      <p className="text-ink-muted">{module.outcome}</p>
    </article>
  )
}
