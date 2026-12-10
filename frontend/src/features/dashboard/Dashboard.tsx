import { Hero } from './Hero'
import { HowItWorks } from './HowItWorks'
import { LearningPath } from './LearningPath'
import { ProgressPanel } from './ProgressPanel'

/** The landing/dashboard screen. Composes the sections; holds no logic itself. */
export function Dashboard() {
  return (
    <>
      <Hero />
      <div className="mx-auto max-w-6xl space-y-16 px-4 pt-4 pb-16 sm:px-6 sm:pb-24">
        <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
          <LearningPath />
          <ProgressPanel />
        </div>
        <HowItWorks />
      </div>
    </>
  )
}
