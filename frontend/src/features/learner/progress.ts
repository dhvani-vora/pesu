import { achievements, dailyQuests, levels, weeklyChallenges, XP } from '../../data/gamification'
import { companionItems } from '../../data/companionItems'
import type { AchievementDef, GoalDef, ItemDef, LevelDef, MetricKey } from '../../types/gamification'
import type { DayStats, LearnerAction, LearnerState } from './types'

/*
 * The rules of Pesu's game, written as plain functions with no screens in
 * sight. That keeps them easy to test and easy to change.
 *
 *   reduce(state, action)  -> the new state after something happens
 *   everything else        -> read-only calculations ("selectors")
 */

// ---------- Dates (always the learner's LOCAL calendar day) ----------

export function dateKey(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function parseKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function addDays(key: string, amount: number): string {
  const date = parseKey(key)
  date.setDate(date.getDate() + amount)
  return dateKey(date)
}

/** The Monday of the week containing `key`. Weekly challenges reset each Monday. */
export function weekStart(key: string): string {
  const daysSinceMonday = (parseKey(key).getDay() + 6) % 7
  return addDays(key, -daysSinceMonday)
}

// ---------- Starting point ----------

export const DEFAULT_COMPANION_NAME = 'Kutti'

export function createInitialState(today: string): LearnerState {
  return {
    version: 1,
    createdOn: today,
    companionName: DEFAULT_COMPANION_NAME,
    outfit: {},
    xp: 0,
    earnedExercises: [],
    lessons: {},
    days: {},
    claimed: [],
    settings: { animations: true },
  }
}

// ---------- Reading the state ----------

const emptyDay: DayStats = { correct: 0, lessons: 0, perfect: 0 }

function isActiveDay(stats: DayStats | undefined): boolean {
  return !!stats && (stats.correct > 0 || stats.lessons > 0)
}

/** Dates (oldest first) on which the learner actually learned something. */
export function activeDates(state: LearnerState): string[] {
  return Object.keys(state.days)
    .filter((key) => isActiveDay(state.days[key]))
    .sort()
}

/**
 * Current streak = consecutive days of learning. Being kind about it:
 * if you haven't learned yet TODAY, a streak that reached yesterday is still
 * alive (the day isn't over). It only resets after a whole day is missed.
 */
export function currentStreak(state: LearnerState, today: string): number {
  const active = new Set(activeDates(state))
  let cursor = active.has(today) ? today : addDays(today, -1)
  let count = 0
  while (active.has(cursor)) {
    count += 1
    cursor = addDays(cursor, -1)
  }
  return count
}

export type StreakStatus = 'none' | 'done-today' | 'keep-going'

export function streakStatus(state: LearnerState, today: string): StreakStatus {
  const active = new Set(activeDates(state))
  if (active.has(today)) return 'done-today'
  return active.has(addDays(today, -1)) ? 'keep-going' : 'none'
}

export function bestStreak(state: LearnerState): number {
  const dates = activeDates(state)
  let best = 0
  let run = 0
  let previous: string | null = null
  for (const date of dates) {
    run = previous !== null && addDays(previous, 1) === date ? run + 1 : 1
    best = Math.max(best, run)
    previous = date
  }
  return best
}

export interface LevelInfo {
  level: number
  title: string
  companionStage: string
  xp: number
  /** XP earned since the start of this level. */
  xpIntoLevel: number
  /** XP between this level and the next (null at the top level). */
  xpSpan: number | null
  /** 0 to 1 progress toward the next level (1 at the top level). */
  progress: number
  next: LevelDef | null
}

export function levelFor(xp: number): LevelInfo {
  let current = levels[0]
  for (const def of levels) if (xp >= def.xp) current = def
  const next = levels.find((def) => def.level === current.level + 1) ?? null
  const xpIntoLevel = xp - current.xp
  const xpSpan = next ? next.xp - current.xp : null
  return {
    level: current.level,
    title: current.title,
    companionStage: current.companionStage,
    xp,
    xpIntoLevel,
    xpSpan,
    progress: xpSpan ? Math.min(1, xpIntoLevel / xpSpan) : 1,
    next,
  }
}

export type Metrics = Record<MetricKey, number>

export function getMetrics(state: LearnerState, today: string): Metrics {
  const start = weekStart(today)
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(start, i))
  const sum = (pick: (d: DayStats) => number, keys: string[]) =>
    keys.reduce((total, key) => total + pick(state.days[key] ?? emptyDay), 0)
  const allKeys = Object.keys(state.days)
  const todayStats = state.days[today] ?? emptyDay
  return {
    correctToday: todayStats.correct,
    lessonsToday: todayStats.lessons,
    perfectToday: todayStats.perfect,
    daysThisWeek: weekDays.filter((key) => isActiveDay(state.days[key])).length,
    correctThisWeek: sum((d) => d.correct, weekDays),
    correctTotal: sum((d) => d.correct, allKeys),
    lessonsTotal: sum((d) => d.lessons, allKeys),
    perfectTotal: sum((d) => d.perfect, allKeys),
    bestStreak: bestStreak(state),
    level: levelFor(state.xp).level,
  }
}

// ---------- Quests and challenges ----------

export interface GoalStatus {
  def: GoalDef
  current: number
  /** Capped at the goal so progress bars never overflow. */
  shown: number
  done: boolean
  claimed: boolean
  /** Key stored in `claimed` once the reward is taken. */
  claimKey: string
}

function goalStatuses(
  defs: GoalDef[],
  state: LearnerState,
  today: string,
  kind: 'daily' | 'weekly',
): GoalStatus[] {
  const metrics = getMetrics(state, today)
  const period = kind === 'daily' ? today : weekStart(today)
  return defs.map((def) => {
    const current = metrics[def.metric]
    const claimKey = `${kind}:${period}:${def.id}`
    return {
      def,
      current,
      shown: Math.min(current, def.goal),
      done: current >= def.goal,
      claimed: state.claimed.includes(claimKey),
      claimKey,
    }
  })
}

export const getDailyQuests = (state: LearnerState, today: string) =>
  goalStatuses(dailyQuests, state, today, 'daily')

export const getWeeklyChallenges = (state: LearnerState, today: string) =>
  goalStatuses(weeklyChallenges, state, today, 'weekly')

// ---------- Achievements and items ----------

export interface AchievementStatus {
  def: AchievementDef
  /** False when it can't be earned yet because the content doesn't exist. */
  available: boolean
  unlocked: boolean
  current: number
  goal: number
}

export function getAchievements(state: LearnerState, today: string): AchievementStatus[] {
  const metrics = getMetrics(state, today)
  return achievements.map((def) => {
    if (def.unavailableReason || !def.metric || !def.goal) {
      return { def, available: false, unlocked: false, current: 0, goal: def.goal ?? 1 }
    }
    const current = metrics[def.metric]
    return {
      def,
      available: true,
      unlocked: current >= def.goal,
      current: Math.min(current, def.goal),
      goal: def.goal,
    }
  })
}

export function unlockedAchievementIds(state: LearnerState, today: string): string[] {
  return getAchievements(state, today)
    .filter((a) => a.unlocked)
    .map((a) => a.def.id)
}

export function isItemUnlocked(item: ItemDef, state: LearnerState, today: string): boolean {
  const rule = item.unlock
  if (rule.kind === 'free') return true
  if (rule.kind === 'level') return levelFor(state.xp).level >= rule.level
  return unlockedAchievementIds(state, today).includes(rule.achievementId)
}

export function itemRequirement(item: ItemDef): string {
  const rule = item.unlock
  if (rule.kind === 'free') return 'Free'
  if (rule.kind === 'level') return `Reach Level ${rule.level}`
  const title = achievements.find((a) => a.id === rule.achievementId)?.title ?? 'an achievement'
  return `Earn the “${title}” achievement`
}

export function unlockedItemIds(state: LearnerState, today: string): string[] {
  return companionItems.filter((i) => isItemUnlocked(i, state, today)).map((i) => i.id)
}

// ---------- What changed? (for celebrations) ----------

export interface ChangeSummary {
  xpGained: number
  levelBefore: number
  levelAfter: number
  newAchievements: AchievementDef[]
  newItems: ItemDef[]
  streak: number
}

export function summarizeChange(
  before: LearnerState,
  after: LearnerState,
  today: string,
): ChangeSummary {
  const achievementsBefore = new Set(unlockedAchievementIds(before, today))
  const itemsBefore = new Set(unlockedItemIds(before, today))
  return {
    xpGained: after.xp - before.xp,
    levelBefore: levelFor(before.xp).level,
    levelAfter: levelFor(after.xp).level,
    newAchievements: getAchievements(after, today)
      .filter((a) => a.unlocked && !achievementsBefore.has(a.def.id))
      .map((a) => a.def),
    newItems: companionItems.filter(
      (i) => isItemUnlocked(i, after, today) && !itemsBefore.has(i.id),
    ),
    streak: currentStreak(after, today),
  }
}

// ---------- The one place state changes ----------

function bumpDay(state: LearnerState, today: string, change: Partial<DayStats>) {
  const day = state.days[today] ?? emptyDay
  return {
    ...state.days,
    [today]: {
      correct: day.correct + (change.correct ?? 0),
      lessons: day.lessons + (change.lessons ?? 0),
      perfect: day.perfect + (change.perfect ?? 0),
    },
  }
}

export function reduce(state: LearnerState, action: LearnerAction): LearnerState {
  switch (action.type) {
    case 'answer-correct': {
      const key = `${action.lessonId}:${action.exerciseId}`
      const alreadyPaid = state.earnedExercises.includes(key)
      const xpAward = alreadyPaid ? 0 : action.firstTry ? XP.firstTry : XP.retry
      return {
        ...state,
        xp: state.xp + xpAward,
        earnedExercises: alreadyPaid ? state.earnedExercises : [...state.earnedExercises, key],
        days: bumpDay(state, action.today, { correct: 1 }),
      }
    }

    case 'lesson-complete': {
      const previous = state.lessons[action.lessonId]
      const perfect = action.total > 0 && action.firstTryCorrect === action.total
      return {
        ...state,
        xp: state.xp + (previous ? 0 : XP.firstLessonCompletion),
        lessons: {
          ...state.lessons,
          [action.lessonId]: {
            completions: (previous?.completions ?? 0) + 1,
            bestFirstTry: Math.max(previous?.bestFirstTry ?? 0, action.firstTryCorrect),
            total: action.total,
            firstCompletedOn: previous?.firstCompletedOn ?? action.today,
          },
        },
        days: bumpDay(state, action.today, { lessons: 1, perfect: perfect ? 1 : 0 }),
      }
    }

    case 'claim': {
      const defs = action.kind === 'daily' ? dailyQuests : weeklyChallenges
      const status = goalStatuses(defs, state, action.today, action.kind).find(
        (s) => s.def.id === action.id,
      )
      // Only claimable if it is really finished and not already claimed.
      if (!status || !status.done || status.claimed) return state
      return {
        ...state,
        xp: state.xp + status.def.rewardXp,
        claimed: [...state.claimed, status.claimKey],
      }
    }

    case 'rename': {
      const name = action.name.trim().slice(0, 16)
      return name && name !== state.companionName ? { ...state, companionName: name } : state
    }

    case 'equip': {
      if (action.itemId === null) {
        return { ...state, outfit: { ...state.outfit, [action.slot]: null } }
      }
      const item = companionItems.find((i) => i.id === action.itemId)
      if (!item || item.slot !== action.slot || !isItemUnlocked(item, state, action.today)) return state
      return { ...state, outfit: { ...state.outfit, [action.slot]: action.itemId } }
    }

    case 'set-animations':
      return { ...state, settings: { ...state.settings, animations: action.on } }

    case 'reset':
      return createInitialState(action.today)
  }
}
