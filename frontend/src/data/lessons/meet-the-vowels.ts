import type { Lesson, LetterCard } from '../../types/lesson'
import { buildRecognitionExercises } from './recognition'

/**
 * Lesson 0.1: Meet the Tamil Vowels.
 *
 * FIRST DRAFT CONTENT: the sound comparisons (“about”, “father”, “bit”) are
 * approximations for English speakers. Please have a fluent Tamil speaker
 * review all text here before it goes to real learners.
 */
const letters: LetterCard[] = [
  {
    id: 'a',
    tamil: 'அ',
    transliteration: 'a',
    length: 'short',
    explanation: 'A short, quick sound, like the first sound in “about”.',
  },
  {
    id: 'aa',
    tamil: 'ஆ',
    transliteration: 'aa',
    length: 'long',
    explanation:
      'A long sound, like the “a” in “father”. Hold it about twice as long as the short a.',
  },
  {
    id: 'i',
    tamil: 'இ',
    transliteration: 'i',
    length: 'short',
    explanation: 'A short, quick sound, like the “i” in “bit”.',
  },
]

export const meetTheVowels: Lesson = {
  id: 'meet-the-vowels',
  number: '0.1',
  moduleNumber: 0,
  title: 'Meet the Tamil Vowels',
  intro: {
    heading: 'Tamil has 12 vowels',
    lead: 'Tamil has 12 independent vowels: letters that stand for a vowel sound all on their own. In Tamil, they have their own name.',
    keyTerm: {
      tamil: 'உயிரெழுத்து',
      transliteration: 'uyirezhuthu',
      meaning: 'Vowel letters. Literally “life letters” (uyir means life, ezhuthu means letter).',
    },
    overview: {
      label: 'The 12 Tamil vowels',
      letters: ['அ', 'ஆ', 'இ', 'ஈ', 'உ', 'ஊ', 'எ', 'ஏ', 'ஐ', 'ஒ', 'ஓ', 'ஔ'],
      focus: ['அ', 'ஆ', 'இ'],
      caption: 'All 12 vowels. You will start with the three highlighted ones.',
    },
    closing:
      'You will not memorize all 12 at once. In this lesson you will meet three, then practice recognizing them. The rest come gradually, in later lessons.',
  },
  letters,
  exercises: buildRecognitionExercises(letters),
}
