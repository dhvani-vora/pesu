import type { Lesson } from '../../types/lesson'
import { meetTheVowels } from './meet-the-vowels'

/** Every lesson in the app. To add a lesson: create its file, list it here. */
export const lessons: Lesson[] = [meetTheVowels]

export function getLesson(id: string): Lesson | undefined {
  return lessons.find((lesson) => lesson.id === id)
}
