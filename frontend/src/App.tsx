import { useEffect, useRef } from 'react'
import { AppShell } from './components/layout/AppShell'
import { CompanionScreen } from './features/companion/CompanionScreen'
import { HomeScreen } from './features/home/HomeScreen'
import { LearnScreen } from './features/learn/LearnScreen'
import { LearnerProvider } from './features/learner/LearnerProvider'
import { LessonRoute } from './features/lesson/LessonRoute'
import { ProfileScreen } from './features/profile/ProfileScreen'
import { RewardsScreen } from './features/rewards/RewardsScreen'
import { useRoute } from './lib/hashRoute'

/**
 * The app: learner progress (saved in the browser) wrapped around the screens.
 * The URL hash decides which screen shows (see lib/hashRoute.ts).
 */
export default function App() {
  return (
    <LearnerProvider>
      <Screens />
    </LearnerProvider>
  )
}

function Screens() {
  const route = useRoute()
  const mainRef = useRef<HTMLElement>(null)

  // When the screen changes, start at the top and move focus into <main>,
  // so keyboard and screen-reader users aren't left on a link that vanished.
  const screenKey = route.name === 'lesson' ? `lesson:${route.lessonId}` : route.name
  const previousScreenKey = useRef(screenKey)
  useEffect(() => {
    if (previousScreenKey.current === screenKey) return
    previousScreenKey.current = screenKey
    window.scrollTo({ top: 0, behavior: 'instant' })
    mainRef.current?.focus({ preventScroll: true })
  }, [screenKey])

  return (
    <>
      {/* Lets keyboard and screen-reader users jump past the navigation. Focuses
          <main> directly instead of changing the URL hash, which would
          interfere with routing. */}
      <a
        href="#main"
        onClick={(event) => {
          event.preventDefault()
          mainRef.current?.focus()
        }}
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-page"
      >
        Skip to main content
      </a>

      {route.name === 'lesson' ? (
        // Lessons open in a focused view with no navigation bars.
        <main ref={mainRef} id="main" tabIndex={-1} className="min-h-screen outline-none">
          <LessonRoute lessonId={route.lessonId} />
        </main>
      ) : (
        <AppShell active={route.name} mainRef={mainRef}>
          {route.name === 'home' && <HomeScreen />}
          {route.name === 'learn' && <LearnScreen />}
          {route.name === 'companion' && <CompanionScreen />}
          {route.name === 'rewards' && <RewardsScreen />}
          {route.name === 'profile' && <ProfileScreen />}
        </AppShell>
      )}
    </>
  )
}
