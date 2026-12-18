import { Mascot } from '../../components/mascot/Mascot'
import { CheckIcon, FlagIcon, LockIcon, StarIcon } from '../../components/ui/icons'
import { zoneThemes } from '../../data/zones'
import { getLesson } from '../../data/lessons'
import { modules } from '../../data/modules'
import { hrefs } from '../../lib/hashRoute'
import { toneStyles, type Tone } from '../../lib/tones'
import type { CurriculumModule } from '../../types/curriculum'
import { isLessonDone, nextLesson } from '../learner/curriculum'
import { useLearner } from '../learner/useLearner'
import { ZoneScene } from './ZoneScene'

/** One stop on the winding path. */
interface MapNode {
  key: string
  kind: 'lesson' | 'more' | 'checkpoint' | 'coming'
  state: 'current' | 'done' | 'locked'
  title: string
  subtitle: string
  chip: string
  href?: string
}

const ROW = 168 // vertical space for each stop, in pixels
const XS = [30, 70] // path zig-zags between these two horizontal positions (%)

/** The whole journey: every module as a themed zone with its path. */
export function JourneyMap() {
  const { state } = useLearner()
  const current = nextLesson(state)

  return (
    <div className="space-y-8">
      {modules.map((module) => (
        <Zone key={module.id} module={module} currentLessonId={current?.lesson.id ?? null} />
      ))}
    </div>
  )
}

function buildNodes(
  module: CurriculumModule,
  currentLessonId: string | null,
  isDone: (id: string) => boolean,
): MapNode[] {
  const lessons = (module.lessonIds ?? []).flatMap((id) => getLesson(id) ?? [])
  if (lessons.length === 0) {
    return [
      {
        key: 'coming',
        kind: 'coming',
        state: 'locked',
        title: `Module ${module.number}`,
        subtitle: 'Lessons are being built',
        chip: 'Coming soon',
      },
    ]
  }
  const nodes: MapNode[] = lessons.map((lesson) => {
    const done = isDone(lesson.id)
    const isCurrent = lesson.id === currentLessonId
    return {
      key: lesson.id,
      kind: 'lesson',
      state: isCurrent ? 'current' : done ? 'done' : 'locked',
      title: `Lesson ${lesson.number}`,
      subtitle: lesson.title,
      chip: isCurrent ? 'Start here' : done ? 'Done. Replay' : 'Not yet',
      href: hrefs.lesson(lesson.id),
    }
  })
  if (module.moreLessonsComing) {
    nodes.push({
      key: 'more',
      kind: 'more',
      state: 'locked',
      title: 'More lessons',
      subtitle: `Coming to Module ${module.number}`,
      chip: 'Coming soon',
    })
  }
  nodes.push({
    key: 'checkpoint',
    kind: 'checkpoint',
    state: 'locked',
    title: `Module ${module.number} checkpoint`,
    subtitle: 'Finish every lesson to reach it',
    chip: 'Locked',
  })
  return nodes
}

function Zone({ module, currentLessonId }: { module: CurriculumModule; currentLessonId: string | null }) {
  const { state } = useLearner()
  const theme = zoneThemes[module.number]
  const style = toneStyles[theme.tone]
  const nodes = buildNodes(module, currentLessonId, (id) => isLessonDone(state, id))
  const lessonCount = (module.lessonIds ?? []).length
  const available = lessonCount > 0

  // Positions along the zig-zag path
  const points = nodes.map((_, i) => ({ x: XS[i % 2], y: i * ROW + 44 }))
  const height = nodes.length * ROW + 24
  const path = points
    .map((p, i) => {
      if (i === 0) return `M ${p.x} ${p.y}`
      const prev = points[i - 1]
      const mid = (prev.y + p.y) / 2
      return `C ${prev.x} ${mid}, ${p.x} ${mid}, ${p.x} ${p.y}`
    })
    .join(' ')

  return (
    <section aria-labelledby={`zone-${module.id}`} className="overflow-hidden rounded-3xl border-2 border-line bg-page">
      {/* Banner */}
      <div className={`relative isolate min-h-36 overflow-hidden border-b-2 ${style.border} ${style.soft}`}>
        <ZoneScene scene={theme.scene} />
        <div className="relative max-w-[62%] p-5 sm:max-w-[55%] sm:p-6">
          <p className={`text-sm font-extrabold tracking-wide uppercase ${style.label}`}>
            Module {module.number}
          </p>
          <h2 id={`zone-${module.id}`} className="text-xl font-black sm:text-2xl">
            {theme.name}
          </h2>
          <p className="mt-1 text-sm font-bold text-ink-muted sm:text-base">{module.title}</p>
          <p
            className={`mt-3 inline-block rounded-full border-2 bg-page px-3 py-0.5 text-xs font-extrabold ${style.border} ${
              available ? 'text-ink' : 'text-ink-muted'
            }`}
          >
            {available
              ? `${lessonCount} lesson${lessonCount === 1 ? '' : 's'} ready`
              : 'Coming soon'}
          </p>
        </div>
      </div>

      {/* Winding path */}
      <div className={`relative mx-auto w-full max-w-md ${available ? '' : 'opacity-90'}`} style={{ height }}>
        <svg
          viewBox={`0 0 100 ${height}`}
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full"
        >
          <path
            d={path}
            fill="none"
            stroke="var(--color-line)"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray="1 18"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <ol className="m-0 list-none p-0">
          {nodes.map((node, i) => (
            <li
              key={node.key}
              className="absolute w-44 -translate-x-1/2"
              style={{ left: `${points[i].x}%`, top: i * ROW }}
            >
              <Stop node={node} tone={theme.tone} />
              {node.state === 'current' && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0"
                  style={{ left: points[i].x < 50 ? '98%' : '-48%' }}
                >
                  <Mascot animated expression="happy" outfit={state.outfit} className="h-24 w-24" />
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Stop({ node, tone }: { node: MapNode; tone: Tone }) {
  const style = toneStyles[tone]
  const isCurrent = node.state === 'current'
  const isDone = node.state === 'done'
  const shape = node.kind === 'checkpoint' ? 'rounded-2xl' : 'rounded-full'

  const circle = isCurrent
    ? `${style.solid} border-page ${style.edge}`
    : isDone
      ? `${style.solid} border-page ${style.edge}`
      : 'border-dashed border-line bg-surface text-ink-muted'

  const icon =
    isDone ? (
      <CheckIcon className="h-9 w-9" />
    ) : isCurrent ? (
      <StarIcon className="h-9 w-9" />
    ) : node.kind === 'checkpoint' ? (
      <FlagIcon className="h-8 w-8" />
    ) : (
      <LockIcon className="h-8 w-8" />
    )

  const body = (
    <>
      <span className="relative mx-auto flex h-20 w-20 items-center justify-center">
        {isCurrent && (
          <span
            aria-hidden="true"
            className={`absolute inset-0 animate-pulse-ring ${shape} ${style.solid} opacity-50`}
          />
        )}
        <span
          className={`relative flex h-20 w-20 items-center justify-center border-4 ${shape} ${circle}`}
        >
          {icon}
        </span>
      </span>
      <span className="mt-2 block text-center">
        <span className="block text-base leading-tight font-black">{node.title}</span>
        <span className="block text-sm leading-tight font-bold text-ink-muted">{node.subtitle}</span>
        <span
          className={`mt-1.5 inline-block rounded-full border-2 px-2.5 py-0.5 text-xs font-extrabold ${
            isCurrent || isDone ? `${style.border} bg-page text-ink` : 'border-line bg-surface text-ink-muted'
          }`}
        >
          {node.chip}
        </span>
      </span>
    </>
  )

  if (node.href) {
    return (
      <a
        href={node.href}
        className="block rounded-3xl pb-1"
        aria-label={`${node.title}: ${node.subtitle}. ${node.chip}`}
      >
        {body}
      </a>
    )
  }
  return <div className="block pb-1">{body}</div>
}
