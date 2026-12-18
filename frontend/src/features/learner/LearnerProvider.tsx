import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { LearnerContext, type LearnerApi } from './LearnerContext'
import { dateKey, reduce, summarizeChange } from './progress'
import { loadLearner, saveLearner } from './storage'
import type { LearnerAction, LearnerState } from './types'

/**
 * Holds the learner's progress for the whole app and saves it to the browser
 * after every change. The rules themselves live in progress.ts.
 */
export function LearnerProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<LearnerState>(() => loadLearner(dateKey(new Date())))
  const [today, setToday] = useState(() => dateKey(new Date()))

  // Always holds the very latest state, even between two quick events.
  const stateRef = useRef(state)

  // If the app stays open past midnight, roll "today" over.
  useEffect(() => {
    const refresh = () => setToday(dateKey(new Date()))
    document.addEventListener('visibilitychange', refresh)
    const timer = window.setInterval(refresh, 60_000)
    return () => {
      document.removeEventListener('visibilitychange', refresh)
      window.clearInterval(timer)
    }
  }, [])

  // The Profile "Animations" setting switches motion off for the whole page.
  useEffect(() => {
    document.documentElement.dataset.motion = state.settings.animations ? 'on' : 'off'
  }, [state.settings.animations])

  const apply = useCallback((action: LearnerAction) => {
    const before = stateRef.current
    const after = reduce(before, action)
    if (after !== before) {
      stateRef.current = after
      setState(after)
      saveLearner(after)
    }
    return { before, after }
  }, [])

  const api = useMemo<LearnerApi>(() => {
    const now = () => dateKey(new Date())
    return {
      state,
      today,
      snapshot: () => stateRef.current,
      recordCorrectAnswer: (lessonId, exerciseId, firstTry) => {
        const t = now()
        const { before, after } = apply({ type: 'answer-correct', today: t, lessonId, exerciseId, firstTry })
        return summarizeChange(before, after, t)
      },
      completeLesson: (lessonId, firstTryCorrect, total, baseline) => {
        const t = now()
        const { after } = apply({ type: 'lesson-complete', today: t, lessonId, firstTryCorrect, total })
        return summarizeChange(baseline, after, t)
      },
      claimReward: (kind, id) => {
        const { before, after } = apply({ type: 'claim', today: now(), kind, id })
        return after.xp - before.xp
      },
      renameCompanion: (name) => void apply({ type: 'rename', name }),
      equip: (slot, itemId) => void apply({ type: 'equip', today: now(), slot, itemId }),
      setAnimations: (on) => void apply({ type: 'set-animations', on }),
      resetProgress: () => void apply({ type: 'reset', today: now() }),
    }
  }, [state, today, apply])

  return <LearnerContext.Provider value={api}>{children}</LearnerContext.Provider>
}
