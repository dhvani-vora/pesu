import type { LetterCard, MultipleChoiceExercise } from '../../types/lesson'

/**
 * Builds "which sound does this letter make?" questions from a lesson's
 * letters: one question per letter, with every letter's transliteration as
 * an answer option. Add a letter to a lesson and a question appears for free.
 */
export function buildRecognitionExercises(letters: LetterCard[]): MultipleChoiceExercise[] {
  return letters.map((letter) => ({
    type: 'multiple-choice',
    id: `recognize-${letter.id}`,
    prompt: 'Which sound does this letter make?',
    tamil: letter.tamil,
    options: letters.map((option) => ({ id: option.id, label: option.transliteration })),
    correctOptionId: letter.id,
    explanation:
      letter.length === 'long'
        ? 'It is a long vowel, so hold the sound a little longer.'
        : 'It is a short vowel, so keep the sound quick.',
  }))
}
