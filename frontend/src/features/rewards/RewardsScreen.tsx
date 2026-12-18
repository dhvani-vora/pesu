import { Mascot } from '../../components/mascot/Mascot'
import { CheckIcon, LockIcon, StarIcon } from '../../components/ui/icons'
import { LevelBadge } from '../../components/ui/LevelBadge'
import { Panel } from '../../components/ui/Panel'
import { ProgressBar } from '../../components/ui/ProgressBar'
import { companionItems } from '../../data/companionItems'
import { levels } from '../../data/gamification'
import { toneStyles } from '../../lib/tones'
import {
  getAchievements,
  getDailyQuests,
  getWeeklyChallenges,
  isItemUnlocked,
  itemRequirement,
  levelFor,
} from '../learner/progress'
import { useLearner } from '../learner/useLearner'
import { GoalList } from './GoalList'

/** Rewards: XP, quests, weekly challenges, achievements and what is coming up. */
export function RewardsScreen() {
  const { state, today } = useLearner()
  const level = levelFor(state.xp)
  const achievements = getAchievements(state, today)
  const earned = achievements.filter((a) => a.unlocked).length
  const lockedItems = companionItems.filter((item) => !isItemUnlocked(item, state, today))

  return (
    <div className="space-y-8">
      {/* XP + level */}
      <Panel tone="sunshine" className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
        <LevelBadge level={level.level} className="h-20 w-20 text-4xl" />
        <div className="min-w-0 flex-1">
          <h1 className="text-3xl font-black tracking-tight">{level.title}</h1>
          <p className="flex items-center gap-1.5 font-extrabold">
            <StarIcon className="h-5 w-5 text-secondary" /> {state.xp} XP total
          </p>
          <ProgressBar
            value={level.progress}
            tone="sunshine"
            label={`Progress to level ${level.level + 1}`}
            valueText={level.next ? `${level.xpIntoLevel} of ${level.xpSpan} XP` : 'Top level'}
            className="mt-3 h-4"
          />
          <p className="mt-1 text-sm font-bold text-ink-muted">
            {level.next
              ? `${level.next.xp - state.xp} XP to Level ${level.next.level}: ${level.next.title}`
              : 'You have reached the top level for now.'}
          </p>
        </div>
      </Panel>

      <div className="grid gap-8 lg:grid-cols-2">
        <section aria-labelledby="r-daily">
          <h2 id="r-daily" className="text-2xl font-black">
            Daily quests
          </h2>
          <p className="mb-3 text-ink-muted">Fresh every day. Finish one, then claim its XP.</p>
          <GoalList goals={getDailyQuests(state, today)} kind="daily" tone="mint" />
        </section>
        <section aria-labelledby="r-weekly">
          <h2 id="r-weekly" className="text-2xl font-black">
            Weekly challenges
          </h2>
          <p className="mb-3 text-ink-muted">Reset every Monday.</p>
          <GoalList goals={getWeeklyChallenges(state, today)} kind="weekly" tone="periwinkle" />
        </section>
      </div>

      {/* Achievements */}
      <section aria-labelledby="r-ach">
        <h2 id="r-ach" className="text-2xl font-black">
          Achievements
        </h2>
        <p className="mb-3 text-ink-muted">
          {earned} of {achievements.length} earned.
        </p>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map(({ def, available, unlocked, current, goal }) => {
            const style = toneStyles[def.tone]
            return (
              <li
                key={def.id}
                className={`rounded-2xl border-2 p-4 ${
                  unlocked
                    ? `${style.soft} ${style.border} ${style.edge}`
                    : 'border-dashed border-line bg-surface'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${
                      unlocked ? style.solid : 'bg-surface-strong text-ink-muted'
                    }`}
                  >
                    {unlocked ? <CheckIcon className="h-6 w-6" /> : <LockIcon className="h-5 w-5" />}
                  </span>
                  <div>
                    <p className="font-black">{def.title}</p>
                    <p className="text-sm text-ink-muted">{def.description}</p>
                  </div>
                </div>
                {!unlocked &&
                  (available ? (
                    <ProgressBar
                      value={current / goal}
                      tone={def.tone}
                      label={`${def.title} progress`}
                      valueText={`${current} of ${goal}`}
                      className="mt-3 h-3"
                    />
                  ) : (
                    <p className="mt-3 text-sm font-bold text-ink-muted">
                      Not available yet. {def.unavailableReason}
                    </p>
                  ))}
              </li>
            )
          })}
        </ul>
      </section>

      {/* Milestones */}
      <section aria-labelledby="r-levels">
        <h2 id="r-levels" className="text-2xl font-black">
          Level milestones
        </h2>
        <p className="mb-3 text-ink-muted">
          Your companion grows as you do. Higher levels need more lessons than exist so far.
        </p>
        <ol className="space-y-3">
          {levels.map((def) => {
            const reached = level.level >= def.level
            const unlocks = companionItems.filter(
              (i) => i.unlock.kind === 'level' && i.unlock.level === def.level,
            )
            return (
              <li
                key={def.level}
                className={`flex items-center gap-4 rounded-2xl border-2 p-4 ${
                  reached ? 'border-periwinkle-edge/40 bg-periwinkle-soft' : 'border-line bg-surface'
                }`}
              >
                <LevelBadge level={def.level} className="h-12 w-12 text-xl" />
                <div className="min-w-0 flex-1">
                  <p className="font-black">
                    {def.title}{' '}
                    <span className="font-bold text-ink-muted">
                      · {def.xp === 0 ? 'where everyone starts' : `${def.xp} XP`}
                    </span>
                  </p>
                  <p className="text-sm text-ink-muted">
                    Your companion is {def.companionStage}.
                    {unlocks.length > 0 && ` Unlocks: ${unlocks.map((i) => i.name).join(', ')}.`}
                  </p>
                </div>
                <span className="text-sm font-extrabold">{reached ? 'Reached' : 'Ahead'}</span>
              </li>
            )
          })}
        </ol>
      </section>

      {/* Reward previews */}
      <section aria-labelledby="r-preview">
        <h2 id="r-preview" className="text-2xl font-black">
          Coming up for your companion
        </h2>
        {lockedItems.length === 0 ? (
          <p className="mt-2 font-bold">Everything is unlocked right now. Nice!</p>
        ) : (
          <ul className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {lockedItems.map((item) => (
              <li key={item.id} className="flex items-center gap-3 rounded-2xl border-2 border-line bg-page p-3">
                <Mascot outfit={{ [item.slot]: item.id }} className="h-20 w-20 shrink-0" />
                <div>
                  <p className="font-extrabold">{item.name}</p>
                  <p className="flex items-start gap-1.5 text-sm font-bold text-ink-muted">
                    <LockIcon className="mt-0.5 h-4 w-4 shrink-0" />
                    {itemRequirement(item)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
