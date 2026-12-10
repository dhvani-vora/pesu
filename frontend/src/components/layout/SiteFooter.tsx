/** Page footer with an honest status note. */
export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-ink-muted sm:flex-row sm:justify-between sm:px-6">
        <p>Pesu is in early development. Lessons and exercises are being built.</p>
        <a
          href="https://github.com/dhvani-vora/pesu"
          className="font-medium text-ink underline underline-offset-4"
          target="_blank"
          rel="noopener noreferrer"
        >
          View the project on GitHub
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </footer>
  )
}
