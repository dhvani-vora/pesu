import { useLearner } from '../../features/learner/useLearner'

const COLORS = ['#F5C84C', '#77BFA3', '#F28B82', '#8B9DEB', '#B83A2D']

/**
 * A burst of falling confetti for celebrations. Pure decoration: it is hidden
 * from screen readers and switches off for reduced-motion / animations-off.
 */
export function Confetti({ count = 36 }: { count?: number }) {
  const { state } = useLearner()
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  // No confetti if the learner turned animations off or their device asks for less motion.
  const hidden = !state.settings.animations || reduceMotion

  // A repeatable scatter (no randomness): spreading by the golden ratio makes
  // the pieces look random while keeping rendering predictable.
  const pieces = Array.from({ length: count }, (_, i) => {
    const t = (i * 0.618034) % 1
    const u = (i * 0.414214) % 1
    return {
      left: ((i * 37.7) % 100) + 0,
      delay: u * 0.8,
      x: (t - 0.5) * 160,
      spin: 360 + u * 540,
      color: COLORS[i % COLORS.length],
      size: 6 + t * 7,
      round: i % 3 === 0,
    }
  })

  if (hidden) return null

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-full overflow-hidden">
      {pieces.map((p, i) => (
        <span
          key={i}
          className="absolute top-0 animate-confetti"
          style={
            {
              left: `${p.left}%`,
              width: p.size,
              height: p.size * (p.round ? 1 : 1.6),
              backgroundColor: p.color,
              borderRadius: p.round ? '9999px' : '2px',
              animationDelay: `${p.delay}s`,
              '--confetti-x': `${p.x}px`,
              '--confetti-spin': `${p.spin}deg`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  )
}
