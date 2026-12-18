import type { AchievementDef, GoalDef, LevelDef } from '../types/gamification'

/**
 * All the reward rules in one place: how much XP things are worth, what the
 * levels are, and which quests and achievements exist. Change numbers here
 * to rebalance the game without touching any screen.
 */

export const XP = {
  /** First time a question is answered correctly on the first try. */
  firstTry: 10,
  /** First time a question is answered correctly after a wrong attempt. */
  retry: 5,
  /** Bonus for finishing a lesson for the very first time. */
  firstLessonCompletion: 20,
}

/** Reaching each level needs this much TOTAL XP. */
export const levels: LevelDef[] = [
  { level: 1, xp: 0, title: 'Newcomer', companionStage: 'a tiny new calf' },
  { level: 2, xp: 30, title: 'Letter Spotter', companionStage: 'a curious calf' },
  { level: 3, xp: 100, title: 'Word Collector', companionStage: 'a cheerful young elephant' },
  { level: 4, xp: 200, title: 'Sentence Builder', companionStage: 'a confident young elephant' },
  { level: 5, xp: 350, title: 'Conversation Starter', companionStage: 'a chatty, grown-up friend' },
]

export const dailyQuests: GoalDef[] = [
  {
    id: 'answer-3',
    title: 'Answer 3 questions correctly',
    description: 'Practice makes the letters stick.',
    metric: 'correctToday',
    goal: 3,
    rewardXp: 10,
  },
  {
    id: 'finish-lesson',
    title: 'Finish a lesson',
    description: 'Make it all the way to the end.',
    metric: 'lessonsToday',
    goal: 1,
    rewardXp: 15,
  },
  {
    id: 'perfect-round',
    title: 'Get a perfect round',
    description: 'Every answer right on the first try.',
    metric: 'perfectToday',
    goal: 1,
    rewardXp: 20,
  },
]

export const weeklyChallenges: GoalDef[] = [
  {
    id: 'three-days',
    title: 'Learn on 3 different days',
    description: 'Little and often beats a big cram.',
    metric: 'daysThisWeek',
    goal: 3,
    rewardXp: 25,
  },
  {
    id: 'twenty-correct',
    title: 'Answer 20 questions correctly',
    description: 'Keep the practice rolling this week.',
    metric: 'correctThisWeek',
    goal: 20,
    rewardXp: 30,
  },
]

export const achievements: AchievementDef[] = [
  {
    id: 'first-letter',
    title: 'First Letter',
    description: 'Answer your first question correctly.',
    tone: 'mint',
    metric: 'correctTotal',
    goal: 1,
  },
  {
    id: 'lesson-graduate',
    title: 'Lesson Graduate',
    description: 'Finish a lesson.',
    tone: 'sunshine',
    metric: 'lessonsTotal',
    goal: 1,
  },
  {
    id: 'sharp-eyes',
    title: 'Sharp Eyes',
    description: 'Get a perfect round: every answer right on the first try.',
    tone: 'periwinkle',
    metric: 'perfectTotal',
    goal: 1,
  },
  {
    id: 'rising-star',
    title: 'Rising Star',
    description: 'Reach Level 2.',
    tone: 'coral',
    metric: 'level',
    goal: 2,
  },
  {
    id: 'ten-right',
    title: 'Ten Right',
    description: 'Answer 10 questions correctly in total.',
    tone: 'mint',
    metric: 'correctTotal',
    goal: 10,
  },
  {
    id: 'steady-learner',
    title: 'Steady Learner',
    description: 'Learn 3 days in a row.',
    tone: 'sunshine',
    metric: 'bestStreak',
    goal: 3,
  },
  {
    id: 'script-starter',
    title: 'Script Starter',
    description: 'Complete every lesson in Module 0.',
    tone: 'terracotta',
    unavailableReason: 'Module 0 has more lessons on the way.',
  },
]
