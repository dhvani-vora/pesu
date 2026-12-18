import { useId } from 'react'
import type { MascotExpression, Outfit } from '../../types/companion'
import { Accessory } from './Accessories'

/**
 * Pesu's baby elephant, drawn as a vector picture (an SVG) so it stays sharp
 * at any size and needs no image files. Everything about her look lives in
 * this folder, so replacing this component with a professional illustration
 * later will not touch the rest of the app.
 *
 * The art is a soft, plush, toy-like periwinkle calf with a terracotta
 * pottu (the dot on her forehead), a little tuft of hair and big ears.
 * The "soft 3D" feel comes from gradients and a glossy highlight.
 */

const INK = '#2B2118'
const BROW = '#6B79C9'
const MOUTH = '#6B3F3A'

interface MascotProps {
  expression?: MascotExpression
  outfit?: Outfit
  /** Gentle floating motion. Turned off automatically for reduced motion. */
  animated?: boolean
  /** Spoken description for screen readers. Omit when decorative. */
  label?: string
  className?: string
}

export function Mascot({
  expression = 'happy',
  outfit = {},
  animated = false,
  label,
  className = 'h-40 w-40',
}: MascotProps) {
  // Gradient ids must be unique per picture or several elephants would clash.
  const uid = useId().replace(/:/g, '')
  const id = (name: string) => `${uid}-${name}`
  const url = (name: string) => `url(#${id(name)})`

  const cheering = expression === 'cheer'
  const tilt = expression === 'curious' ? -6 : expression === 'pout' ? 2 : 0

  return (
    <svg
      viewBox="0 -16 260 276"
      className={`${animated ? 'animate-bob' : ''} ${className}`}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      data-expression={expression}
    >
      <defs>
        <radialGradient id={id('head')} cx=".36" cy=".28" r=".95">
          <stop offset="0" stopColor="#E8ECFE" />
          <stop offset=".42" stopColor="#B6C1F4" />
          <stop offset="1" stopColor="#8794E0" />
        </radialGradient>
        <radialGradient id={id('ear')} cx=".35" cy=".3" r=".95">
          <stop offset="0" stopColor="#CDD5F9" />
          <stop offset="1" stopColor="#8B98E2" />
        </radialGradient>
        <radialGradient id={id('earIn')} cx=".4" cy=".35" r=".85">
          <stop offset="0" stopColor="#FFDCD6" />
          <stop offset="1" stopColor="#F4A59E" />
        </radialGradient>
        <radialGradient id={id('body')} cx=".4" cy=".22" r="1">
          <stop offset="0" stopColor="#C2CBF6" />
          <stop offset="1" stopColor="#8794E0" />
        </radialGradient>
        <linearGradient id={id('trunk')} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#C3CCF7" />
          <stop offset=".55" stopColor="#A5B1F0" />
          <stop offset="1" stopColor="#8794E0" />
        </linearGradient>
        <filter id={id('soft')} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3.2" />
        </filter>
      </defs>

      {/* Soft ground shadow */}
      <ellipse cx="130" cy="242" rx="78" ry="10" fill={INK} opacity=".12" />

      {/* Ears (behind the head) */}
      <g transform="rotate(-9 56 104)">
        <circle cx="54" cy="106" r="50" fill={url('ear')} />
        <circle cx="61" cy="110" r="33" fill={url('earIn')} />
      </g>
      <g transform="rotate(9 204 104)">
        <circle cx="206" cy="106" r="50" fill={url('ear')} />
        <circle cx="199" cy="110" r="33" fill={url('earIn')} />
      </g>

      {/* Body, belly, feet */}
      <ellipse cx="130" cy="192" rx="64" ry="52" fill={url('body')} />
      <ellipse cx="130" cy="206" rx="38" ry="29" fill="#E3E8FD" opacity=".6" />
      {[94, 166].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy="234" rx="27" ry="15" fill="#9AA7EC" />
          <ellipse cx={cx} cy="229" rx="22" ry="9" fill="#B9C3F5" opacity=".7" />
          {[-9, 0, 9].map((dx) => (
            <ellipse key={dx} cx={cx + dx} cy="238" rx="4" ry="4.6" fill="#FFF3E3" />
          ))}
        </g>
      ))}

      {/* Arms (raised when cheering) */}
      <g transform={cheering ? 'rotate(150 66 170)' : 'rotate(10 66 170)'}>
        <ellipse cx="66" cy="192" rx="15" ry="27" fill={url('body')} />
        <ellipse cx="66" cy="214" rx="12" ry="8" fill="#AAB6F1" />
      </g>
      <g transform={cheering ? 'rotate(-150 194 170)' : 'rotate(-10 194 170)'}>
        <ellipse cx="194" cy="192" rx="15" ry="27" fill={url('body')} />
        <ellipse cx="194" cy="214" rx="12" ry="8" fill="#AAB6F1" />
      </g>

      {/* Head group (tilts for some moods) */}
      <g transform={`rotate(${tilt} 130 150)`}>
        <circle cx="130" cy="112" r="68" fill={url('head')} />
        <ellipse
          cx="98"
          cy="66"
          rx="30"
          ry="14"
          transform="rotate(-28 98 66)"
          fill="#fff"
          opacity=".5"
          filter={url('soft')}
        />

        {/* Tuft of hair */}
        <path
          d="M123 46 Q118 32 128 28 M131 45 Q132 30 143 31 M138 47 Q145 38 153 42"
          fill="none"
          stroke="#7684D6"
          strokeWidth="4.5"
          strokeLinecap="round"
        />

        {/* Pottu */}
        <circle cx="130" cy="76" r="6" fill="#B83A2D" />
        <circle cx="128" cy="74" r="1.8" fill="#fff" opacity=".65" />

        {/* Cheeks */}
        <ellipse
          cx="84"
          cy="134"
          rx={expression === 'pout' ? 14 : 13}
          ry={expression === 'pout' ? 10 : 9}
          fill="#F28B82"
          opacity={cheering ? 0.7 : 0.5}
        />
        <ellipse
          cx="176"
          cy="134"
          rx={expression === 'pout' ? 14 : 13}
          ry={expression === 'pout' ? 10 : 9}
          fill="#F28B82"
          opacity={cheering ? 0.7 : 0.5}
        />

        {/* Neck accessories sit under the trunk */}
        {outfit.neck && <Accessory id={outfit.neck} />}

        {/* Trunk: a darker stroke underneath gives it an outline and depth */}
        <path
          d={
            cheering
              ? 'M130 126 C130 152 128 168 142 174 C156 180 168 166 164 150'
              : 'M130 126 C130 152 127 168 140 176 C149 181 156 176 155 168'
          }
          fill="none"
          stroke="#7684D6"
          strokeWidth="34"
          strokeLinecap="round"
        />
        <path
          d={
            cheering
              ? 'M130 126 C130 152 128 168 142 174 C156 180 168 166 164 150'
              : 'M130 126 C130 152 127 168 140 176 C149 181 156 176 155 168'
          }
          fill="none"
          stroke={url('trunk')}
          strokeWidth="29"
          strokeLinecap="round"
        />
        <path
          d={
            cheering
              ? 'M124 134 C124 156 123 166 135 171'
              : 'M124 134 C124 156 122 168 133 175'
          }
          fill="none"
          stroke="#fff"
          strokeWidth="5"
          strokeLinecap="round"
          opacity=".4"
        />
        <path
          d="M118 148 q12 7 24 0 M118 160 q12 7 22 0"
          fill="none"
          stroke="#7684D6"
          strokeWidth="2.6"
          strokeLinecap="round"
          opacity=".55"
        />

        {/* Mouth */}
        {expression === 'pout' ? (
          <g fill="none" stroke={MOUTH} strokeWidth="4" strokeLinecap="round">
            <path d="M92 164 Q101 152 113 158" />
            <path d="M168 164 Q159 152 147 158" />
          </g>
        ) : expression === 'sleepy' ? (
          <g fill="none" stroke={MOUTH} strokeWidth="3.5" strokeLinecap="round">
            <path d="M94 156 Q102 162 112 157" />
            <path d="M166 156 Q158 162 148 157" />
          </g>
        ) : (
          <g fill="none" stroke={MOUTH} strokeWidth={cheering ? 4.5 : 4} strokeLinecap="round">
            <path d={cheering ? 'M88 150 Q100 170 114 158' : 'M92 152 Q101 166 113 158'} />
            <path d={cheering ? 'M172 150 Q160 170 146 158' : 'M168 152 Q159 166 147 158'} />
          </g>
        )}

        {/* Eyes and eyebrows */}
        <Eyes expression={expression} />

        {/* Face accessory */}
        {outfit.face && <Accessory id={outfit.face} />}
      </g>

      {/* Mood extras */}
      {expression === 'pout' && (
        <path
          d="M91 126 Q85 135 91 142 Q97 135 91 126 Z"
          fill="#CFE3FF"
          stroke="#8BB3E8"
          strokeWidth="1.5"
        />
      )}
      {cheering && (
        <g fill="#F5C84C">
          <path d="M40 40 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4z" />
          <path d="M222 36 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z" />
          <path d="M232 128 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill="#F28B82" />
        </g>
      )}
      {expression === 'sleepy' && (
        <g fill="none" stroke={BROW} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M206 44 h16 l-16 18 h16" />
          <path d="M228 22 h11 l-11 13 h11" />
        </g>
      )}

      {/* Ear flowers and hat sit on top of everything */}
      {outfit.ear && <Accessory id={outfit.ear} />}
      {outfit.head && <Accessory id={outfit.head} />}
    </svg>
  )
}

/** Both eyes (and eyebrows) for one expression. */
function Eyes({ expression }: { expression: MascotExpression }) {
  const L = 102
  const R = 158
  const Y = 108

  const closedHappy = (cx: number) => (
    <path
      d={`M${cx - 12} ${Y + 4} Q${cx} ${Y - 14} ${cx + 12} ${Y + 4}`}
      fill="none"
      stroke={INK}
      strokeWidth="5"
      strokeLinecap="round"
    />
  )
  const closedSleepy = (cx: number) => (
    <path
      d={`M${cx - 12} ${Y - 2} Q${cx} ${Y + 10} ${cx + 12} ${Y - 2}`}
      fill="none"
      stroke={INK}
      strokeWidth="4.5"
      strokeLinecap="round"
    />
  )
  const open = (cx: number, rx: number, ry: number, shine = 1) => (
    <g>
      <ellipse cx={cx} cy={Y} rx={rx} ry={ry} fill={INK} />
      <circle cx={cx - 3.5} cy={Y - 4.5} r={3.6 * shine} fill="#fff" />
      <circle cx={cx + 3.5} cy={Y + 4.5} r={1.8 * shine} fill="#fff" opacity=".9" />
    </g>
  )

  if (expression === 'cheer')
    return (
      <>
        {closedHappy(L)}
        {closedHappy(R)}
      </>
    )
  if (expression === 'sleepy')
    return (
      <>
        {closedSleepy(L)}
        {closedSleepy(R)}
      </>
    )
  if (expression === 'pout')
    return (
      <>
        {open(L, 11, 14, 1.25)}
        {open(R, 11, 14, 1.25)}
        <g fill="none" stroke={BROW} strokeWidth="4.5" strokeLinecap="round">
          <path d={`M${L - 16} ${Y - 18} L${L + 12} ${Y - 28}`} />
          <path d={`M${R + 16} ${Y - 18} L${R - 12} ${Y - 28}`} />
        </g>
      </>
    )
  if (expression === 'curious')
    return (
      <>
        {open(L, 9.5, 12)}
        {open(R, 10.5, 14)}
        <g fill="none" stroke={BROW} strokeWidth="4.5" strokeLinecap="round">
          <path d={`M${L - 12} ${Y - 20} Q${L} ${Y - 25} ${L + 12} ${Y - 19}`} />
          <path d={`M${R - 12} ${Y - 28} Q${R} ${Y - 38} ${R + 12} ${Y - 27}`} />
        </g>
      </>
    )
  return (
    <>
      {open(L, 9.5, 12)}
      {open(R, 9.5, 12)}
    </>
  )
}
