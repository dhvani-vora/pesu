import { useEffect, useRef } from 'react'
import { SiteFooter } from './components/layout/SiteFooter'
import { SiteHeader } from './components/layout/SiteHeader'
import { Dashboard } from './features/dashboard/Dashboard'
import { LessonRoute } from './features/lesson/LessonRoute'
import { useRoute } from './lib/hashRoute'

/**
 * App shell: skip link, header, main content, footer.
 * The URL hash decides which screen goes inside <main> (see lib/hashRoute.ts).
 */
export default function App() {
  const route = useRoute()
  const mainRef = useRef<HTMLElement>(null)

  // When the screen changes, start at the top and move focus into <main>,
  // so keyboard and screen-reader users aren't left on a link that vanished.
  const screenKey = route.name === 'lesson' ? `lesson:${route.lessonId}` : 'dashboard'
  const previousScreenKey = useRef(screenKey)
  useEffect(() => {
    if (previousScreenKey.current === screenKey) return
    previousScreenKey.current = screenKey
    window.scrollTo({ top: 0, behavior: 'instant' })
    mainRef.current?.focus({ preventScroll: true })
  }, [screenKey])

  return (
    <div className="flex min-h-screen flex-col">
      {/* Lets keyboard and screen-reader users jump past the header. Focuses
          <main> directly instead of changing the URL hash, which would
          interfere with routing. */}
      <a
        href="#main"
        onClick={(event) => {
          event.preventDefault()
          mainRef.current?.focus()
        }}
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-10 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-page"
      >
        Skip to main content
      </a>
      <SiteHeader onDashboard={route.name === 'dashboard'} />
      <main ref={mainRef} id="main" tabIndex={-1} className="flex-1 outline-none">
        {route.name === 'dashboard' ? <Dashboard /> : <LessonRoute lessonId={route.lessonId} />}
      </main>
      <SiteFooter />
    </div>
  )
}
