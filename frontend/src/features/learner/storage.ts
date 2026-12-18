import { companionItems } from '../../data/companionItems'
import { createInitialState, DEFAULT_COMPANION_NAME } from './progress'
import type { DayStats, LearnerState, LessonRecord } from './types'

/**
 * Saves the learner's progress in this browser (localStorage). There is no
 * server and no account: clearing browser data clears progress. When a real
 * backend arrives, only this file needs to change.
 */
const STORAGE_KEY = 'pesu.learner.v1'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

const num = (v: unknown, fallback = 0) =>
  typeof v === 'number' && Number.isFinite(v) && v >= 0 ? v : fallback

/** Reads saved progress, repairing anything missing or damaged instead of crashing. */
export function loadLearner(today: string): LearnerState {
  const fresh = createInitialState(today)
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return fresh
    const data: unknown = JSON.parse(raw)
    if (!isRecord(data) || data.version !== 1) return fresh

    const days: Record<string, DayStats> = {}
    if (isRecord(data.days)) {
      for (const [key, value] of Object.entries(data.days)) {
        if (isRecord(value))
          days[key] = { correct: num(value.correct), lessons: num(value.lessons), perfect: num(value.perfect) }
      }
    }

    const lessons: Record<string, LessonRecord> = {}
    if (isRecord(data.lessons)) {
      for (const [key, value] of Object.entries(data.lessons)) {
        if (isRecord(value))
          lessons[key] = {
            completions: num(value.completions),
            bestFirstTry: num(value.bestFirstTry),
            total: num(value.total),
            firstCompletedOn: typeof value.firstCompletedOn === 'string' ? value.firstCompletedOn : today,
          }
      }
    }

    const outfit: LearnerState['outfit'] = {}
    if (isRecord(data.outfit)) {
      for (const item of companionItems) {
        if (data.outfit[item.slot] === item.id) outfit[item.slot] = item.id
      }
    }

    const strings = (v: unknown) => (Array.isArray(v) ? v.filter((s): s is string => typeof s === 'string') : [])

    return {
      version: 1,
      createdOn: typeof data.createdOn === 'string' ? data.createdOn : today,
      companionName:
        typeof data.companionName === 'string' && data.companionName.trim()
          ? data.companionName.trim().slice(0, 16)
          : DEFAULT_COMPANION_NAME,
      outfit,
      xp: num(data.xp),
      earnedExercises: strings(data.earnedExercises),
      lessons,
      days,
      claimed: strings(data.claimed),
      settings: {
        animations: isRecord(data.settings) ? data.settings.animations !== false : true,
      },
    }
  } catch {
    return fresh
  }
}

export function saveLearner(state: LearnerState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Storage can be full or blocked (private browsing). Progress just won't persist.
  }
}
