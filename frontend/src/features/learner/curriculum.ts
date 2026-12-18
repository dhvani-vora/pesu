import { getLesson } from '../../data/lessons'
import { modules } from '../../data/modules'
import type { CurriculumModule } from '../../types/curriculum'
import type { Lesson } from '../../types/lesson'
import type { LearnerState } from './types'

/** Every lesson that really exists, in learning order, with its module. */
export function allLessons(): { lesson: Lesson; module: CurriculumModule }[] {
  return modules.flatMap((module) =>
    (module.lessonIds ?? []).flatMap((id) => {
      const lesson = getLesson(id)
      return lesson ? [{ lesson, module }] : []
    }),
  )
}

export function isLessonDone(state: LearnerState, lessonId: string): boolean {
  return (state.lessons[lessonId]?.completions ?? 0) > 0
}

/** The first lesson not finished yet, or null when everything available is done. */
export function nextLesson(state: LearnerState) {
  return allLessons().find(({ lesson }) => !isLessonDone(state, lesson.id)) ?? null
}

/** Where "Continue" should go: the next new lesson, otherwise the first one to replay. */
export function continueTarget(state: LearnerState) {
  const next = nextLesson(state)
  if (next) return { ...next, isReplay: false }
  const first = allLessons()[0]
  return first ? { ...first, isReplay: true } : null
}
