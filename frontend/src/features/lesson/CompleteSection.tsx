import { Confetti } from '../../components/ui/Confetti'
import { Mascot } from '../../components/mascot/Mascot'
import { Button } from '../../components/ui/Button'
import { FlameIcon, GiftIcon, StarIcon } from '../../components/ui/icons'
import { LevelBadge } from '../../components/ui/LevelBadge'
import { Panel } from '../../components/ui/Panel'
import { TamilText } from '../../components/ui/TamilText'
import { hrefs } from '../../lib/hashRoute'
import { toneStyles } from '../../lib/tones'
import type { LetterCard, PracticeResult } from '../../types/lesson'
import { getDailyQuests, levelFor, type ChangeSummary } from '../learner/progress'
import { useLearner } from '../learner/useLearner'

interface CompleteSectionProps {
  letters: LetterCard[]
  result: PracticeResult
  /** What this practice round earned: XP, level-ups, achievements, new items. */
  summary: ChangeSummary
  onPracticeAgain: () => void
  onReview: () => void
}

/** The end screen: a celebration, what was earned, and where to go next. */
export function CompleteSection({ letters, result, summary, onPracticeAgain, onReview }: CompleteSectionProps) {
  const { state, today } = useLearner()
  const perfect = result.firstTryCorrect === result.total
  const leveledUp = summary.levelAfter > summary.levelBefore
  const level = levelFor(state.xp)
  const claimable = getDailyQuests(state, today).filter((q) => q.done && !q.claimed).length

  return (
    <section aria-labelledby="complete-heading" className="space-y-8">
      <Panel tone="sunshine" className="relative overflow-hidden p-6 text-center sm:p-10">
        <Confetti />
        <Mascot
          animated
          expression="cheer"
          outfit={state.outfit}
          label={`${state.companionName} is cheering for you`}
          className="relative mx-auto h-48 w-48 sm:h-56 sm:w-56"
        />
        <p className="relative text-sm font-extrabold tracking-wide text-mint-ink uppercase">
          Lesson complete
        </p>
        <h2 id="complete-heading" className="relative mt-1 text-4xl font-black tracking-tight sm:text-5xl">
          {perfect ? 'Perfect score!' : 'Nice work!'}
        </h2>
        <p className="relative mt-5 text-6xl font-black">
          {result.firstTryCorrect}
          <span className="text-ink-muted"> / {result.total}</span>
        </p>
        <p className="relative mt-1 font-extrabold text-ink-muted">correct on the first try</p>
        <p className="relative mx-auto mt-5 max-w-md text-lg font-bold">
          {perfect
            ? `You recognized every letter on the first try. ${state.companionName} is so proud!`
            : 'You got there in the end. Another round will help the shapes stick.'}
        </p>
      </Panel>

      {/* What this round earned */}
      <ul className="grid gap-4 sm:grid-cols-3">
        <li className="flex items-center gap-3 rounded-2xl border-2 border-sunshine-edge/40 bg-sunshine-soft p-4">
          <StarIcon className="h-9 w-9 shrink-0 text-secondary" />
          <div>
            <p className="text-2xl leading-none font-black">
              {summary.xpGained > 0 ? `+${summary.xpGained} XP` : 'No new XP'}
            </p>
            <p className="text-sm font-bold text-ink-muted">
              {summary.xpGained > 0 ? 'earned this round' : 'you earned it here before'}
            </p>
          </div>
        </li>
        <li className="flex items-center gap-3 rounded-2xl border-2 border-coral-edge/40 bg-coral-soft p-4">
          <FlameIcon className="h-9 w-9 shrink-0 text-accent" />
          <div>
            <p className="text-2xl leading-none font-black">{summary.streak}</p>
            <p className="text-sm font-bold text-ink-muted">
              {summary.streak === 1 ? 'day streak. A great start!' : 'day streak. Keep it going!'}
            </p>
          </div>
        </li>
        <li className="flex items-center gap-3 rounded-2xl border-2 border-periwinkle-edge/40 bg-periwinkle-soft p-4">
          <LevelBadge level={level.level} className="h-11 w-11 text-lg" />
          <div>
            <p className="text-lg leading-tight font-black">{level.title}</p>
            <p className="text-sm font-bold text-ink-muted">
              {level.next ? `${level.next.xp - state.xp} XP to Level ${level.next.level}` : 'Top level'}
            </p>
          </div>
        </li>
      </ul>

      {leveledUp && (
        <Panel tone="periwinkle" className="flex items-center gap-4 p-5">
          <LevelBadge level={summary.levelAfter} className="h-16 w-16 text-3xl" />
          <div>
            <p className="text-xl font-black">Level up!</p>
            <p className="font-bold">
              You&rsquo;re now Level {level.level}: {level.title}. {state.companionName} is{' '}
              {level.companionStage}.
            </p>
          </div>
        </Panel>
      )}

      {summary.newAchievements.length > 0 && (
        <section aria-labelledby="new-achievements">
          <h3 id="new-achievements" className="text-xl font-black">
            New achievements
          </h3>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {summary.newAchievements.map((a) => (
              <li
                key={a.id}
                className={`animate-pop rounded-2xl border-2 p-4 ${toneStyles[a.tone].soft} ${toneStyles[a.tone].border}`}
              >
                <p className="font-black">{a.title}</p>
                <p className="text-sm font-bold text-ink-muted">{a.description}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {summary.newItems.length > 0 && (
        <Panel tone="mint" className="flex items-center gap-4 p-5">
          <GiftIcon className="h-9 w-9 shrink-0 text-mint-ink" />
          <p className="font-bold">
            <span className="font-black">New for {state.companionName}:</span>{' '}
            {summary.newItems.map((i) => i.name).join(', ')}.{' '}
            <a href={hrefs.companion} className="font-extrabold underline underline-offset-4">
              Try {summary.newItems.length === 1 ? 'it' : 'them'} on
            </a>
          </p>
        </Panel>
      )}

      {claimable > 0 && (
        <p className="rounded-2xl border-2 border-sunshine-edge/40 bg-sunshine-soft p-4 font-bold">
          You have {claimable} quest reward{claimable === 1 ? '' : 's'} ready to claim.{' '}
          <a href={hrefs.rewards} className="font-extrabold underline underline-offset-4">
            Go to Rewards
          </a>
        </p>
      )}

      <div>
        <h3 className="text-xl font-black">Letters you met</h3>
        <ul className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {letters.map((letter) => (
            <li
              key={letter.id}
              className="rounded-2xl border-2 border-line bg-surface p-4 text-center shadow-[0_3px_0_0_var(--color-line)]"
            >
              <TamilText as="p" className="text-4xl leading-normal font-bold">
                {letter.tamil}
              </TamilText>
              <p className="mt-1 font-extrabold text-accent">{letter.transliteration}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-wrap gap-3">
        <Button href={hrefs.learn}>Back to Learn</Button>
        <Button variant="secondary" onClick={onPracticeAgain}>
          Practice again
        </Button>
        <Button variant="secondary" onClick={onReview}>
          Review the letters
        </Button>
      </div>
    </section>
  )
}
