/**
 * Small inline icons. They are decorative (aria-hidden): wherever one is used,
 * the meaning is also written out in text. They take their color from the
 * surrounding text color (currentColor).
 */
interface IconProps {
  className?: string
}

function Svg({ className = 'h-6 w-6', children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  )
}

export const HomeIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M3.5 11 12 4l8.5 7" />
    <path d="M5.5 10v9.5h13V10" />
    <path d="M10 19.5v-5h4v5" />
  </Svg>
)

export const MapIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4 18c0-5 6-3 6-7S5 8 8 5" />
    <circle cx="8" cy="4.5" r="1.6" />
    <path d="M20 6c0 4-6 3-6 7s5 2 3 6" />
    <circle cx="17" cy="19.5" r="1.6" />
  </Svg>
)

export const CompanionIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="11" r="5" />
    <circle cx="5.5" cy="10" r="3" />
    <circle cx="18.5" cy="10" r="3" />
    <path d="M12 14c0 3 -1 5 1.5 6" />
    <circle cx="10.2" cy="10" r=".6" fill="currentColor" />
    <circle cx="13.8" cy="10" r=".6" fill="currentColor" />
  </Svg>
)

export const TrophyIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M7 4h10v5a5 5 0 0 1-10 0z" />
    <path d="M7 6H4.5a2.5 2.5 0 0 0 2.6 3.6M17 6h2.5a2.5 2.5 0 0 1-2.6 3.6" />
    <path d="M12 14v3.5M8.5 20h7M9.5 17.5h5" />
  </Svg>
)

export const UserIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="8.5" r="3.8" />
    <path d="M4.5 20c.8-4 3.6-5.7 7.5-5.7s6.7 1.7 7.5 5.7" />
  </Svg>
)

export const FlameIcon = ({ className = 'h-6 w-6' }: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
    <path
      d="M12.5 2.5c.4 3-1.2 4.6-2.6 6.3C8.5 10.5 7 12.2 7 14.8a5 5 0 0 0 10 0c0-2-.9-3.3-1.7-4.3-.3 1.2-.9 2-1.7 2.3.4-3.3-.1-7.4-1.1-10.3z"
      fill="currentColor"
    />
    <path
      d="M12 20a2.8 2.8 0 0 1-2.8-2.8c0-1.5 1-2.3 1.8-3.2.3 1 .8 1.5 1.4 1.8.6-.5.9-1.2 1-2 .8.9 1.4 1.8 1.4 3.1A2.8 2.8 0 0 1 12 20z"
      fill="#faf6f0"
      opacity=".75"
    />
  </svg>
)

export const StarIcon = ({ className = 'h-6 w-6' }: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
    <path
      d="m12 2.8 2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.6l-5.4 2.9 1.1-6.1L3.2 9.2l6.1-.8z"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  </svg>
)

export const LockIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x="5" y="10.5" width="14" height="9.5" rx="2.5" />
    <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
  </Svg>
)

export const CheckIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </Svg>
)

export const CloseIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </Svg>
)

export const ArrowRightIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Svg>
)

export const FlagIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M6 21V4" />
    <path d="M6 4.5c4-2 6 2 12 0v8c-6 2-8-2-12 0" />
  </Svg>
)

export const SparkleIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 3v5M12 16v5M3 12h5M16 12h5M6.5 6.5l2.5 2.5M15 15l2.5 2.5M17.5 6.5 15 9M9 15l-2.5 2.5" />
  </Svg>
)

export const GiftIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x="4" y="9" width="16" height="11" rx="2" />
    <path d="M3 9h18M12 9v11" />
    <path d="M12 9c-1-4-5-4.5-5-2s3 2 5 2zM12 9c1-4 5-4.5 5-2s-3 2-5 2z" />
  </Svg>
)
