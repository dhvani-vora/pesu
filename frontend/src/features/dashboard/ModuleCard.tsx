import { getLesson } from '../../data/lessons'
import { hrefs } from '../../lib/hashRoute'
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
  // Only lessons that actually exist get a link.
  const lessons = (module.lessonIds ?? []).flatMap((id) => getLesson(id) ?? [])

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
      {lessons.length > 0 && (
        <ul className="mt-auto flex flex-col gap-2 pt-3">
          {lessons.map((lesson) => (
            <li key={lesson.id}>
              <a
                href={hrefs.lesson(lesson.id)}
                className="flex min-h-12 items-center justify-between gap-3 rounded-xl border border-line bg-page px-4 py-2 font-semibold hover:bg-surface-strong active:bg-line"
              >
                <span>
                  Lesson {lesson.number}: {lesson.title}
                </span>
                <span aria-hidden="true">&rarr;</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </article>
  )
}
