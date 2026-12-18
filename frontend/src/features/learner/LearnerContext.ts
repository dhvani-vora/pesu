import { createContext } from 'react'
import type { ItemId, ItemSlot } from '../../types/companion'
import type { ChangeSummary } from './progress'
import type { LearnerState } from './types'

/** Everything screens can read from, and ask for, about the learner. */
export interface LearnerApi {
  state: LearnerState
  /** Today's date key (local time). Refreshes if the app stays open past midnight. */
  today: string
  /** A copy of the current state, handy as a "before" picture for celebrations. */
  snapshot: () => LearnerState
  recordCorrectAnswer: (lessonId: string, exerciseId: string, firstTry: boolean) => ChangeSummary
  /** `baseline` is the state from when the practice round began. */
  completeLesson: (
    lessonId: string,
    firstTryCorrect: number,
    total: number,
    baseline: LearnerState,
  ) => ChangeSummary
  claimReward: (kind: 'daily' | 'weekly', id: string) => number
  renameCompanion: (name: string) => void
  equip: (slot: ItemSlot, itemId: ItemId | null) => void
  setAnimations: (on: boolean) => void
  resetProgress: () => void
}

export const LearnerContext = createContext<LearnerApi | null>(null)
