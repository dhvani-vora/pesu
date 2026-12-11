/** The sections of a lesson, in order. "complete" is the end screen, not a step. */
export type LessonStep = 'intro' | 'letters' | 'practice' | 'complete'

export const lessonSteps: { id: Exclude<LessonStep, 'complete'>; label: string }[] = [
  { id: 'intro', label: 'Introduction' },
  { id: 'letters', label: 'The letters' },
  { id: 'practice', label: 'Practice' },
]
