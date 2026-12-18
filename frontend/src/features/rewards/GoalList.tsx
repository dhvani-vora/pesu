import { useState } from 'react'
import { Button } from '../../components/ui/Button'
import { CheckIcon, StarIcon } from '../../components/ui/icons'
import { ProgressBar } from '../../components/ui/ProgressBar'
import type { Tone } from '../../lib/tones'
import type { GoalStatus } from '../learner/progress'
import { useLearner } from '../learner/useLearner'

interface GoalListProps {
  goals: GoalStatus[]
  kind: 'daily' | 'weekly'
  /** The color of the progress bars in this list. */
  tone: Tone
}

/**
 * Daily quests or weekly challenges. Progress comes from real learning
 * activity. When one is finished, the learner presses "Claim" to collect its
 * XP (once only).
 */
export function GoalList({ goals, kind, tone }: GoalListProps) {
  const { claimReward } = useLearner()
  const [message, setMessage] = useState('')

  function claim(id: string, title: string) {
    const gained = claimReward(kind, id)
    if (gained > 0) setMessage(`Claimed ${gained} XP for “${title}”.`)
  }

  return (
    <>
      <ul className="space-y-3">
        {goals.map(({ def, shown, done, claimed }) => (
          <li
            key={def.id}
            className="rounded-2xl border-2 border-line bg-page p-4 shadow-[0_3px_0_0_var(--color-line)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
              <div className="min-w-0 flex-1">
                <p className="font-extrabold">{def.title}</p>
                <p className="text-sm text-ink-muted">{def.description}</p>
              </div>
              {claimed ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-mint-soft px-3 py-1 text-sm font-extrabold text-mint-ink">
                  <CheckIcon className="h-4 w-4" /> Claimed
                </span>
              ) : done ? (
                <Button variant="reward" size="sm" onClick={() => claim(def.id, def.title)}>
                  Claim +{def.rewardXp} XP
                </Button>
              ) : (
                <span className="inline-flex items-center gap-1 text-sm font-extrabold text-sunshine-ink">
                  <StarIcon className="h-4 w-4 text-secondary" /> +{def.rewardXp} XP
                </span>
              )}
            </div>
            <div className="mt-3 flex items-center gap-3">
              <ProgressBar
                value={shown / def.goal}
                tone={tone}
                label={def.title}
                valueText={`${shown} of ${def.goal}`}
                className="h-3 flex-1"
              />
              <span className="w-12 text-right text-sm font-extrabold tabular-nums">
                {shown}/{def.goal}
              </span>
            </div>
          </li>
        ))}
      </ul>
      <p role="status" aria-live="polite" className="sr-only">
        {message}
      </p>
    </>
  )
}
