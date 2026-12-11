import { hrefs } from '../../lib/hashRoute'
import { TamilText } from '../ui/TamilText'

interface SiteHeaderProps {
  /** True on the dashboard. The section links only make sense there. */
  onDashboard: boolean
}

/** Top bar: wordmark, plus in-page navigation on the dashboard. */
export function SiteHeader({ onDashboard }: SiteHeaderProps) {
  return (
    <header className="border-b border-line bg-page">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <a
          href={onDashboard ? '#main' : hrefs.dashboard}
          className="flex items-baseline gap-2"
          aria-label={onDashboard ? 'Pesu, back to top' : 'Pesu, go to dashboard'}
        >
          <span className="text-2xl font-bold tracking-tight">Pesu</span>
          <TamilText className="text-lg text-ink-muted">பேசு</TamilText>
        </a>
        {onDashboard && (
          <nav aria-label="Main">
            <ul className="flex items-center gap-1 text-sm font-medium sm:gap-4 sm:text-base">
              <li>
                <a
                  href="#path"
                  className="inline-flex min-h-11 items-center rounded-lg px-3 hover:bg-surface"
                >
                  Learning path
                </a>
              </li>
              <li>
                <a
                  href="#how"
                  className="inline-flex min-h-11 items-center rounded-lg px-3 hover:bg-surface"
                >
                  How it works
                </a>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  )
}
