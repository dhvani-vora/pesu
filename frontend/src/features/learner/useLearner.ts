import { useContext } from 'react'
import { LearnerContext, type LearnerApi } from './LearnerContext'

/** Read the learner's progress and ask for changes. Use inside <LearnerProvider>. */
export function useLearner(): LearnerApi {
  const api = useContext(LearnerContext)
  if (!api) throw new Error('useLearner must be used inside <LearnerProvider>')
  return api
}
