import { useState } from 'react'
import { Mascot } from '../../components/mascot/Mascot'
import { Button } from '../../components/ui/Button'
import { Panel } from '../../components/ui/Panel'
import { modules } from '../../data/modules'
import { zoneThemes } from '../../data/zones'
import { hrefs } from '../../lib/hashRoute'
import { toneStyles } from '../../lib/tones'
import { isLessonDone } from '../learner/curriculum'
import { activeDates, bestStreak, currentStreak, getMetrics, levelFor } from '../learner/progress'
import { useLearner } from '../learner/useLearner'

/** Profile: progress and stats, settings, and honest notes about accounts. */
export function ProfileScreen() {
  const { state, today, setAnimations, resetProgress } = useLearner()
  const [confirmingReset, setConfirmingReset] = useState(false)
  const level = levelFor(state.xp)
  const metrics = getMetrics(state, today)
  const since = new Date(`${state.createdOn}T00:00:00`).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  const stats = [
    { label: 'Lessons finished', value: metrics.lessonsTotal, tone: 'mint' as const },
    { label: 'Questions answered correctly', value: metrics.correctTotal, tone: 'sunshine' as const },
    { label: 'Perfect rounds', value: metrics.perfectTotal, tone: 'periwinkle' as const },
    { label: 'Days you learned', value: activeDates(state).length, tone: 'coral' as const },
    { label: 'Current streak (days)', value: currentStreak(state, today), tone: 'coral' as const },
    { label: 'Best streak (days)', value: bestStreak(state), tone: 'sunshine' as const },
  ]

  return (
    <div className="space-y-8">
      <Panel tone="coral" className="flex flex-col items-center gap-4 p-5 sm:flex-row sm:p-6">
        <Mascot
          expression="happy"
          outfit={state.outfit}
          label={`${state.companionName}, your companion`}
          className="h-32 w-32 shrink-0"
        />
        <div className="text-center sm:text-left">
          <h1 className="text-3xl font-black tracking-tight">Your profile</h1>
          <p className="text-lg font-extrabold">
            Level {level.level}: {level.title}
          </p>
          <p className="font-bold text-ink-muted">
            {state.xp} XP · learning with {state.companionName} since {since}
          </p>
        </div>
      </Panel>

      <section aria-labelledby="p-stats">
        <h2 id="p-stats" className="mb-3 text-2xl font-black">
          Learning statistics
        </h2>
        <dl className="grid grid-cols-2 gap-4 lg:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className={`rounded-2xl border-2 p-4 ${toneStyles[stat.tone].soft} ${toneStyles[stat.tone].border}`}
            >
              <dd className="text-4xl leading-none font-black">{stat.value}</dd>
              <dt className="mt-1 text-sm font-bold text-ink-muted">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="p-modules">
        <h2 id="p-modules" className="mb-3 text-2xl font-black">
          Modules
        </h2>
        <ol className="space-y-3">
          {modules.map((module) => {
            const ids = module.lessonIds ?? []
            const done = ids.filter((id) => isLessonDone(state, id)).length
            const theme = zoneThemes[module.number]
            const label =
              ids.length === 0
                ? 'Coming soon'
                : done === 0
                  ? 'Not started'
                  : `${done} of ${ids.length} available lessons done`
            return (
              <li
                key={module.id}
                className="flex items-center justify-between gap-3 rounded-2xl border-2 border-line bg-surface p-4"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-black ${toneStyles[theme.tone].solid}`}
                  >
                    {module.number}
                  </span>
                  <div>
                    <p className="font-extrabold">{module.title}</p>
                    <p className="text-sm font-bold text-ink-muted">
                      {module.moreLessonsComing && ids.length > 0
                        ? `${label}. More lessons coming.`
                        : label}
                    </p>
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
        <p className="mt-2 text-sm font-bold text-ink-muted">
          No module is fully complete yet, because each is still getting new lessons.
        </p>
      </section>

      <section aria-labelledby="p-settings" className="space-y-4">
        <h2 id="p-settings" className="text-2xl font-black">
          Settings
        </h2>

        <Panel tone="neutral" edge={false} className="flex items-center justify-between gap-4 p-4">
          <div>
            <p id="anim-label" className="font-extrabold">
              Animations
            </p>
            <p className="text-sm text-ink-muted">
              Bouncing, confetti and other motion. Off also follows your device&rsquo;s
              reduced-motion setting.
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={state.settings.animations}
            aria-labelledby="anim-label"
            onClick={() => setAnimations(!state.settings.animations)}
            className={`relative h-9 w-16 shrink-0 cursor-pointer rounded-full border-2 ${
              state.settings.animations ? 'border-mint-edge bg-mint' : 'border-line bg-surface-strong'
            }`}
          >
            <span
              aria-hidden="true"
              className={`absolute top-0.5 h-7 w-7 rounded-full bg-page shadow ${
                state.settings.animations ? 'left-[1.9rem]' : 'left-0.5'
              }`}
            />
            <span className="sr-only">{state.settings.animations ? 'On' : 'Off'}</span>
          </button>
        </Panel>

        <Panel tone="neutral" edge={false} className="flex flex-wrap items-center justify-between gap-3 p-4">
          <div>
            <p className="font-extrabold">Companion name</p>
            <p className="text-sm text-ink-muted">Currently {state.companionName}.</p>
          </div>
          <Button href={hrefs.companion} variant="secondary" size="sm">
            Change on Companion
          </Button>
        </Panel>

        <Panel tone="neutral" edge={false} className="p-4">
          <p className="font-extrabold">Account</p>
          <p className="text-ink-muted">
            Sign-in isn&rsquo;t available yet. Your progress is saved only in this browser on this
            device, so clearing your browser data will clear it.
          </p>
        </Panel>

        <Panel tone="neutral" edge={false} className="p-4">
          <p className="font-extrabold">Start over</p>
          <p className="text-ink-muted">
            Erase XP, streaks, quests, outfits and lesson progress on this device.
          </p>
          {confirmingReset ? (
            <div role="alert" className="mt-3 rounded-2xl border-2 border-accent/40 bg-terracotta-soft p-4">
              <p className="font-extrabold">Erase everything? This can&rsquo;t be undone.</p>
              <div className="mt-3 flex flex-wrap gap-3">
                <Button
                  size="sm"
                  onClick={() => {
                    resetProgress()
                    setConfirmingReset(false)
                  }}
                >
                  Yes, erase it all
                </Button>
                <Button size="sm" variant="secondary" onClick={() => setConfirmingReset(false)}>
                  Keep my progress
                </Button>
              </div>
            </div>
          ) : (
            <div className="mt-3">
              <Button size="sm" variant="secondary" onClick={() => setConfirmingReset(true)}>
                Reset my progress
              </Button>
            </div>
          )}
        </Panel>
      </section>
    </div>
  )
}
