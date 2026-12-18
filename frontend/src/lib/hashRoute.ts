import { useEffect, useState } from 'react'

/**
 * A tiny hash-based router: the "page" is stored in the URL after the #.
 *
 *   #/                       -> Home
 *   #/learn                  -> Learn (the journey map)
 *   #/companion              -> Companion
 *   #/rewards                -> Rewards
 *   #/profile                -> Profile
 *   #/lessons/<lessonId>     -> a lesson
 *
 * Why not react-router yet? With a handful of screens it would be extra weight.
 * We can switch later (auth, nested routes) by replacing this one file.
 *
 * Plain anchors such as #main are NOT routes: they only scroll the current
 * page, so they never change which screen is shown.
 */
export type TabName = 'home' | 'learn' | 'companion' | 'rewards' | 'profile'
export type Route = { name: TabName } | { name: 'lesson'; lessonId: string }

/** Builds the href for each screen, so links are never hand-typed. */
export const hrefs = {
  home: '#/',
  learn: '#/learn',
  companion: '#/companion',
  rewards: '#/rewards',
  profile: '#/profile',
  lesson: (lessonId: string) => `#/lessons/${lessonId}`,
  /** Old name for Home. Kept so the retired dashboard files still compile. */
  dashboard: '#/',
}

const tabPaths: Record<string, TabName> = {
  '': 'home',
  '/': 'home',
  '/learn': 'learn',
  '/companion': 'companion',
  '/rewards': 'rewards',
  '/profile': 'profile',
}

const homeRoute: Route = { name: 'home' }

/** Returns null for in-page anchors (#main), meaning "keep the current route". */
export function parseHash(hash: string): Route | null {
  if (hash === '' || hash === '#') return homeRoute
  if (!hash.startsWith('#/')) return null
  const path = hash.slice(1)
  const tab = tabPaths[path]
  if (tab) return { name: tab }
  const lesson = /^\/lessons\/([\w-]+)$/.exec(path)
  if (lesson) return { name: 'lesson', lessonId: lesson[1] }
  return homeRoute // unknown path: go home
}

function isSameRoute(a: Route, b: Route): boolean {
  if (a.name !== b.name) return false
  return a.name === 'lesson' && b.name === 'lesson' ? a.lessonId === b.lessonId : true
}

/** Subscribes to URL changes (links, Back/Forward buttons) and returns the route. */
export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash) ?? homeRoute)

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
