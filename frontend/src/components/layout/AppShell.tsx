import type { ReactNode } from 'react'
import { currentStreak, levelFor } from '../../features/learner/progress'
import { useLearner } from '../../features/learner/useLearner'
import { hrefs, type TabName } from '../../lib/hashRoute'
import { toneStyles, type Tone } from '../../lib/tones'
import { Mascot } from '../mascot/Mascot'
import { CompanionIcon, FlameIcon, HomeIcon, MapIcon, StarIcon, TrophyIcon, UserIcon } from '../ui/icons'
import { StatPill } from '../ui/StatPill'
import { TamilText } from '../ui/TamilText'

/** The five destinations. Each has its own signature color. */
const destinations: {
  key: TabName
  label: string
  href: string
  Icon: (p: { className?: string }) => React.JSX.Element
  tone: Tone
}[] = [
  { key: 'home', label: 'Home', href: hrefs.home, Icon: HomeIcon, tone: 'terracotta' },
  { key: 'learn', label: 'Learn', href: hrefs.learn, Icon: MapIcon, tone: 'mint' },
  { key: 'companion', label: 'Companion', href: hrefs.companion, Icon: CompanionIcon, tone: 'periwinkle' },
  { key: 'rewards', label: 'Rewards', href: hrefs.rewards, Icon: TrophyIcon, tone: 'sunshine' },
  { key: 'profile', label: 'Profile', href: hrefs.profile, Icon: UserIcon, tone: 'coral' },
]

interface AppShellProps {
  active: TabName
  mainRef: React.Ref<HTMLElement>
  children: ReactNode
}

/**
 * The frame around Home, Learn, Companion, Rewards and Profile:
 * a sidebar on large screens, a top bar + bottom tab bar on phones.
 */
export function AppShell({ active, mainRef, children }: AppShellProps) {
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[17rem_1fr]">
      <SideNav active={active} />
      <div className="flex min-w-0 flex-col">
        <MobileTopBar />
        <main ref={mainRef} id="main" tabIndex={-1} className="flex-1 outline-none">
          <div className="mx-auto w-full max-w-5xl px-4 pt-5 pb-28 sm:px-6 lg:px-10 lg:pt-10 lg:pb-12">
            {children}
          </div>
        </main>
      </div>
      <BottomNav active={active} />
    </div>
  )
}

function Brand() {
  return (
    <a href={hrefs.home} className="flex items-center gap-2 rounded-2xl" aria-label="Pesu, go to Home">
      <Mascot className="h-11 w-11" />
      <span className="flex items-baseline gap-2">
        <span className="text-2xl font-black tracking-tight">Pesu</span>
        <TamilText className="text-lg font-bold text-ink-muted">பேசு</TamilText>
      </span>
    </a>
  )
}

/** Streak and XP pills, driven by the learner's real progress. */
function LiveStats({ compact = false }: { compact?: boolean }) {
  const { state, today } = useLearner()
  const streak = currentStreak(state, today)
  return (
    <div className="flex flex-wrap items-center gap-2">
      <StatPill
        tone="coral"
        icon={<FlameIcon className="h-4 w-4 text-accent" />}
        value={streak}
        label="day streak"
        compact={compact}
      />
      <StatPill
        tone="sunshine"
        icon={<StarIcon className="h-4 w-4 text-secondary" />}
        value={state.xp}
        label="XP"
        compact={compact}
      />
    </div>
  )
}

function SideNav({ active }: { active: TabName }) {
  const { state } = useLearner()
  const level = levelFor(state.xp)
  return (
    <aside className="sticky top-0 hidden h-screen flex-col gap-6 border-r-2 border-line bg-surface px-4 py-6 lg:flex">
      <div className="px-2">
        <Brand />
      </div>
      <nav aria-label="Main">
        <ul className="flex flex-col gap-2">
          {destinations.map(({ key, label, href, Icon, tone }) => {
            const isActive = key === active
            const style = toneStyles[tone]
            return (
              <li key={key}>
                <a
                  href={href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-12 items-center gap-3 rounded-2xl border-2 px-4 text-lg font-extrabold ${
                    isActive
                      ? `${style.solid} border-transparent ${style.edge}`
                      : 'border-transparent text-ink-muted hover:bg-surface-strong hover:text-ink'
                  }`}
                >
                  <Icon className="h-6 w-6" />
                  {label}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
      <div className="mt-auto space-y-3 rounded-3xl border-2 border-line bg-page p-4">
        <p className="text-sm font-extrabold">
          Level {level.level} <span className="text-ink-muted">· {level.title}</span>
        </p>
        <LiveStats />
      </div>
    </aside>
  )
}

function MobileTopBar() {
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between gap-2 border-b-2 border-line bg-page/95 px-4 py-2 backdrop-blur lg:hidden">
      <Brand />
      <LiveStats compact />
    </header>
  )
}

function BottomNav({ active }: { active: TabName }) {
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-30 border-t-2 border-line bg-surface pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <ul className="mx-auto flex max-w-xl items-stretch justify-between px-1">
        {destinations.map(({ key, label, href, Icon, tone }) => {
          const isActive = key === active
          const style = toneStyles[tone]
          return (
            <li key={key} className="flex-1">
              <a
                href={href}
                aria-current={isActive ? 'page' : undefined}
                className={`flex min-h-16 flex-col items-center justify-center gap-0.5 rounded-2xl text-[0.72rem] font-extrabold ${
                  isActive ? 'text-ink' : 'text-ink-muted'
                }`}
              >
                <span
                  className={`flex h-8 w-12 items-center justify-center rounded-full ${
                    isActive ? style.solid : ''
                  }`}
                >
                  <Icon className="h-6 w-6" />
                </span>
                {label}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
