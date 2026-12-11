/**
 * Types for lesson content.
 *
 * Lessons are plain data. The UI in features/lesson/ is generic and just
 * renders whatever a Lesson contains, so new letters and lessons are added
 * by writing data, not UI code.
 *
 * RULE: Tamil script only ever appears in fields named `tamil`, `letters`,
 * or `focus`. Never put Tamil inside a sentence string, because plain strings
 * can't carry lang="ta". The UI wraps Tamil fields in <TamilText>.
 */

export type VowelLength = 'short' | 'long'

/** One letter taught on a card. */
export interface LetterCard {
  /** Stable id, also used as the answer-option id in exercises. */
  id: string
  tamil: string
  /** English-letter spelling (Tanglish), e.g. "aa" */
  transliteration: string
  length: VowelLength
  /** Short plain-English explanation of the sound. No Tamil script in here. */
  explanation: string
}

export interface KeyTerm {
  tamil: string
  transliteration: string
  meaning: string
}

/** A row showing the whole alphabet, with the letters being taught highlighted. */
export interface AlphabetOverview {
  /** Accessible name for the row, e.g. "The 12 Tamil vowels" */
  label: string
  letters: string[]
  /** Subset of `letters` taught in this lesson. */
  focus: string[]
  caption: string
}

export interface LessonIntro {
  heading: string
  lead: string
  keyTerm: KeyTerm
  overview: AlphabetOverview
  closing: string
}

export interface ChoiceOption {
  id: string
  /** What the learner reads and taps. */
  label: string
}

/** "Here is a Tamil letter. Which answer is right?" */
export interface MultipleChoiceExercise {
  type: 'multiple-choice'
  id: string
  prompt: string
  /** Tamil shown large above the options. */
  tamil: string
  options: ChoiceOption[]
  correctOptionId: string
  /** Shown after a correct answer. No Tamil script in here. */
  explanation: string
}

/** Add new exercise types here (matching, fill-in-the-blank, ...). */
export type Exercise = MultipleChoiceExercise

export interface Lesson {
  /** Used in the URL: #/lessons/<id> */
  id: string
  /** Display number, e.g. "0.1" */
  number: string
  moduleNumber: number
  title: string
  intro: LessonIntro
  letters: LetterCard[]
  exercises: Exercise[]
}

/** The outcome of one practice run. */
export interface PracticeResult {
  total: number
  /** Questions answered correctly on the first attempt. */
  firstTryCorrect: number
}
