import type { ItemId, ItemSlot, Outfit } from '../../types/companion'

/** What happened on one calendar day. Only real learning activity is counted. */
export interface DayStats {
  /** Questions answered correctly. */
  correct: number
  /** Lessons finished. */
  lessons: number
  /** Rounds where every answer was right on the first try. */
  perfect: number
}

export interface LessonRecord {
  /** How many times the learner has reached the end of this lesson. */
  completions: number
  /** Best first-try score so far (out of `total`). */
  bestFirstTry: number
  total: number
  firstCompletedOn: string
}

/**
 * Everything Pesu remembers about the learner. It is saved in the browser
 * (see storage.ts). Everything else, like the streak, level, quest progress and
 * achievements, is CALCULATED from this, so it can never drift out of sync.
 */
export interface LearnerState {
  version: 1
  /** Date (YYYY-MM-DD, local time) the learner first opened Pesu. */
  createdOn: string
  companionName: string
  outfit: Outfit
  xp: number
  /** "lessonId:exerciseId" for every question that has already paid out XP. */
  earnedExercises: string[]
  lessons: Record<string, LessonRecord>
  /** Activity per date key (YYYY-MM-DD, local time). */
  days: Record<string, DayStats>
  /** Reward keys already claimed, like "daily:2026-12-11:answer-3". */
  claimed: string[]
  settings: { animations: boolean }
}

export type LearnerAction =
  | {
      type: 'answer-correct'
      today: string
      lessonId: string
      exerciseId: string
      firstTry: boolean
    }
  | {
      type: 'lesson-complete'
      today: string
      lessonId: string
      firstTryCorrect: number
      total: number
    }
  | { type: 'claim'; today: string; kind: 'daily' | 'weekly'; id: string }
  | { type: 'rename'; name: string }
  | { type: 'equip'; today: string; slot: ItemSlot; itemId: ItemId | null }
  | { type: 'set-animations'; on: boolean }
  | { type: 'reset'; today: string }
