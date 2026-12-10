import { TamilText } from '../ui/TamilText'

/** Top bar: wordmark and in-page navigation. */
export function SiteHeader() {
  return (
    <header className="border-b border-line bg-page">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <a href="#main" className="flex items-baseline gap-2" aria-label="Pesu, back to top">
          <span className="text-2xl font-bold tracking-tight">Pesu</span>
          <TamilText className="text-lg text-ink-muted">பேசு</TamilText>
        </a>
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
      </div>
    </header>
  )
}
