import { Mascot } from '../../components/mascot/Mascot'
import { Panel } from '../../components/ui/Panel'
import { allLessons, isLessonDone } from '../learner/curriculum'
import { useLearner } from '../learner/useLearner'
import { JourneyMap } from './JourneyMap'

/** Learn: the illustrated journey through all five modules. */
export function LearnScreen() {
  const { state } = useLearner()
  const lessons = allLessons()
  const done = lessons.filter(({ lesson }) => isLessonDone(state, lesson.id)).length

  return (
    <div className="space-y-6">
      <Panel tone="mint" className="flex items-center gap-4 p-5 sm:gap-6 sm:p-6">
        <Mascot
          expression="happy"
          outfit={state.outfit}
          className="hidden h-24 w-24 shrink-0 sm:block"
        />
        <div>
          <h1 className="text-3xl font-black tracking-tight sm:text-4xl">Your journey</h1>
          <p className="mt-1 font-bold text-ink-muted">
            {done} of {lessons.length} available lesson{lessons.length === 1 ? '' : 's'} done. The
            rest of the map is still being built, one zone at a time.
          </p>
        </div>
      </Panel>
      <JourneyMap />
    </div>
  )
}
