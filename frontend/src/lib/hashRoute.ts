import { useEffect, useState } from 'react'

/**
 * A tiny hash-based router: the "page" is stored in the URL after the #.
 *
 *   #/                       -> dashboard
 *   #/lessons/<lessonId>     -> a lesson
 *
 * Why not react-router yet? With two screens it would be extra weight. We
 * can switch later (auth, nested routes) by replacing this one file.
 *
 * Plain anchors such as #path or #how are NOT routes: they only scroll the
 * current page, so they never change which screen is shown.
 */
export type Route = { name: 'dashboard' } | { name: 'lesson'; lessonId: string }

/** Builds the href for each screen, so links are never hand-typed. */
export const hrefs = {
  dashboard: '#/',
  lesson: (lessonId: string) => `#/lessons/${lessonId}`,
}

const dashboardRoute: Route = { name: 'dashboard' }

/** Returns null for in-page anchors (#path), meaning "keep the current route". */
export function parseHash(hash: string): Route | null {
  if (hash === '' || hash === '#' || hash === '#/') return dashboardRoute
  const lesson = /^#\/lessons\/([\w-]+)$/.exec(hash)
  if (lesson) return { name: 'lesson', lessonId: lesson[1] }
  if (hash.startsWith('#/')) return dashboardRoute // unknown path: go home
  return null
}

function isSameRoute(a: Route, b: Route): boolean {
  if (a.name !== b.name) return false
  return a.name === 'lesson' && b.name === 'lesson' ? a.lessonId === b.lessonId : true
}

/** Subscribes to URL changes (links, Back/Forward buttons) and returns the route. */
export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash) ?? dashboardRoute)

  useEffect(() => {
    function handleHashChange() {
      const next = parseHash(window.location.hash)
      if (next) setRoute((current) => (isSameRoute(current, next) ? current : next))
    }
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  return route
}
