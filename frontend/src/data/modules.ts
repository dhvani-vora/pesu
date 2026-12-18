import type { CurriculumModule } from '../types/curriculum'

/**
 * The learning path. Titles come from the project README.
 * The `outcome` lines are first drafts. Please review and reword them.
 *
 * Later this file is replaced by lesson content loaded from Supabase or
 * from per-module content files. The type stays the same.
 */
export const modules: CurriculumModule[] = [
  {
    id: 'script-foundations',
    number: 0,
    title: 'Tamil Script Foundations',
    outcome: 'Recognize your first Tamil letters and the sounds they make.',
    status: 'in-development',
    lessonIds: ['meet-the-vowels'],
    moreLessonsComing: true,
  },
  {
    id: 'greetings-introductions',
    number: 1,
    title: 'Greetings and Introductions',
    outcome: 'Greet someone and introduce yourself in spoken Tamil.',
    status: 'in-development',
  },
  {
    id: 'everyday-expressions',
    number: 2,
    title: 'Everyday Expressions',
    outcome: 'Use common expressions to get through everyday situations.',
    status: 'planned',
  },
  {
    id: 'basic-sentences',
    number: 3,
    title: 'Basic Sentence Construction',
    outcome: 'Build your own simple sentences instead of repeating memorized ones.',
    status: 'planned',
  },
  {
    id: 'everyday-conversations',
    number: 4,
    title: 'Everyday Conversations',
    outcome: 'Follow and join simple everyday conversations.',
    status: 'planned',
  },
]
