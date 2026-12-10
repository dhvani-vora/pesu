import { SiteFooter } from './components/layout/SiteFooter'
import { SiteHeader } from './components/layout/SiteHeader'
import { Dashboard } from './features/dashboard/Dashboard'

/**
 * App shell: skip link, header, main content, footer.
 * When we add routing, the <Dashboard /> inside <main> becomes one route.
 */
export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Lets keyboard and screen-reader users jump past the header. */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-10 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-page"
      >
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <Dashboard />
      </main>
      <SiteFooter />
    </div>
  )
}
