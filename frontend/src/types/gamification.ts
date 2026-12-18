import type { ItemId, ItemSlot } from './companion'
import type { Tone } from '../lib/tones'

/** The numbers the reward rules can be based on. See features/learner/progress.ts. */
export type MetricKey =
  | 'correctToday'
  | 'lessonsToday'
  | 'perfectToday'
  | 'daysThisWeek'
  | 'correctThisWeek'
  | 'correctTotal'
  | 'lessonsTotal'
  | 'perfectTotal'
  | 'bestStreak'
  | 'level'

export interface LevelDef {
  level: number
  /** Total XP needed to reach this level. */
  xp: number
  title: string
  /** How the elephant is described at this level. */
  companionStage: string
}

/** A goal that resets each day (daily quest) or each week (weekly challenge). */
export interface GoalDef {
  id: string
  title: string
  description: string
  metric: MetricKey
  goal: number
  rewardXp: number
}

export interface AchievementDef {
  id: string
  title: string
  description: string
  tone: Tone
  metric?: MetricKey
  goal?: number
  /** Set when it can't be earned yet (the content doesn't exist yet). */
  unavailableReason?: string
}

export type ItemUnlock =
  | { kind: 'free' }
  | { kind: 'level'; level: number }
  | { kind: 'achievement'; achievementId: string }

export interface ItemDef {
  id: ItemId
  slot: ItemSlot
  name: string
  description: string
  unlock: ItemUnlock
}
