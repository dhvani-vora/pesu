/**
 * Shared types describing Pesu's curriculum.
 *
 * Keeping these in one place means the UI, and later the Supabase tables
 * and lesson content, all agree on what a "module" is.
 */

/** Where a module is in its life. Real lesson states (locked, in progress,
 *  completed) will be added when progress tracking exists. */
export type ModuleStatus = 'in-development' | 'planned'

export interface CurriculumModule {
  /** Stable identifier, safe to use as a React key and later as a DB key. */
  id: string
  /** Module 0, Module 1, ... (matches the README). */
  number: number
  title: string
  /** What a learner can DO after the module, phrased as a "can-do" outcome. */
  outcome: string
  status: ModuleStatus
  /** Ids of the lessons in this module (see data/lessons). Omit if none exist yet. */
  lessonIds?: string[]
  /** True while the module is still getting more lessons (so it can't be "complete" yet). */
  moreLessonsComing?: boolean
}
