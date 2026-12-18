/** A round "Level N" badge. */
export function LevelBadge({ level, className = 'h-16 w-16 text-2xl' }: { level: number; className?: string }) {
  return (
    <span
      className={`inline-flex shrink-0 flex-col items-center justify-center rounded-full border-2 border-periwinkle-edge bg-periwinkle font-black text-ink shadow-[0_4px_0_0_var(--color-periwinkle-edge)] ${className}`}
    >
      <span className="sr-only">Level </span>
      <span aria-hidden="true" className="leading-none">
        {level}
      </span>
    </span>
  )
}
