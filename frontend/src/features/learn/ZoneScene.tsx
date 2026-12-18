import type { ZoneTheme } from '../../data/zones'

/**
 * The illustrated backdrop of a zone banner. Each module gets its own little
 * scene so the journey feels like travelling through different places. These
 * are decorative pictures (hidden from screen readers); the zone's name and
 * tagline are real text laid on top.
 */
const skies: Record<ZoneTheme['scene'], string> = {
  grove: '#DDEADF',
  village: '#F9ECCC',
  market: '#F8DED8',
  workshop: '#E2E2EF',
  square: '#F2DCD2',
}

const hills: Record<ZoneTheme['scene'], [string, string]> = {
  grove: ['#BFE0D0', '#9CCFB9'],
  village: ['#F3DFA4', '#E9CD7F'],
  market: ['#F3C3BB', '#EBA79E'],
  workshop: ['#C9CDEB', '#AEB5E3'],
  square: ['#E6BFAE', '#D9A38F'],
}

export function ZoneScene({ scene }: { scene: ZoneTheme['scene'] }) {
  const [far, near] = hills[scene]
  return (
    <svg
      viewBox="0 0 600 160"
      preserveAspectRatio="xMaxYMid slice"
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
    >
      <rect width="600" height="160" fill={skies[scene]} />
      <path d="M0 120 Q120 70 260 112 T600 96 V160 H0Z" fill={far} />
      <path d="M0 140 Q150 108 300 134 T600 126 V160 H0Z" fill={near} />

      {scene === 'grove' && (
        <g>
          <circle cx="520" cy="38" r="20" fill="#F5C84C" />
          <path d="M470 160 C455 110 495 70 560 52 C560 100 530 140 500 160Z" fill="#5FAF8F" />
          <path d="M470 160 C490 118 520 88 556 58" fill="none" stroke="#3F8369" strokeWidth="3" />
          <path d="M540 160 C535 120 565 96 600 90 L600 160Z" fill="#77BFA3" />
          <path d="M400 160 C392 128 412 104 440 94 C446 122 432 148 420 160Z" fill="#8CCDB1" />
        </g>
      )}
      {scene === 'village' && (
        <g>
          <circle cx="470" cy="34" r="20" fill="#F5C84C" />
          <rect x="400" y="86" width="64" height="48" rx="6" fill="#FAF6F0" />
          <path d="M392 90 L432 56 L472 90Z" fill="#F28B82" />
          <rect x="424" y="108" width="16" height="26" rx="4" fill="#B83A2D" />
          <rect x="492" y="96" width="56" height="40" rx="6" fill="#FAF6F0" />
          <path d="M484 100 L520 70 L556 100Z" fill="#8B9DEB" />
          <rect x="513" y="114" width="14" height="22" rx="4" fill="#8B9DEB" />
        </g>
      )}
      {scene === 'market' && (
        <g>
          <rect x="414" y="84" width="6" height="52" fill="#B5A58E" />
          <rect x="534" y="84" width="6" height="52" fill="#B5A58E" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path
              key={i}
              d={`M${410 + i * 22} 66 h22 v18 q-11 10 -22 0z`}
              fill={i % 2 ? '#FAF6F0' : '#F28B82'}
            />
          ))}
          <rect x="420" y="112" width="114" height="24" rx="5" fill="#C9A06B" />
          {[438, 462, 486, 510].map((x, i) => (
            <circle key={x} cx={x} cy="108" r="9" fill={['#F5C84C', '#F28B82', '#77BFA3', '#F5C84C'][i]} />
          ))}
        </g>
      )}
      {scene === 'workshop' && (
        <g>
          <rect x="420" y="108" width="56" height="30" rx="5" fill="#8B9DEB" />
          <rect x="484" y="108" width="56" height="30" rx="5" fill="#F5C84C" />
          <rect x="446" y="76" width="56" height="30" rx="5" fill="#F28B82" />
          <rect x="470" y="46" width="38" height="28" rx="5" fill="#77BFA3" />
          <circle cx="396" cy="42" r="14" fill="none" stroke="#8B9DEB" strokeWidth="7" strokeDasharray="6 5" />
        </g>
      )}
      {scene === 'square' && (
        <g>
          <path d="M380 24 Q480 70 590 22" fill="none" stroke="#8C2A1F" strokeWidth="2.5" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => {
            const x = 392 + i * 28
            const y = 24 + Math.sin((i / 6) * Math.PI) * 30
            return (
              <path
                key={i}
                d={`M${x} ${y} l12 2 l-4 18z`}
                fill={['#F5C84C', '#77BFA3', '#F28B82', '#8B9DEB'][i % 4]}
              />
            )
          })}
          <circle cx="430" cy="110" r="15" fill="#F5C84C" />
          <rect x="426" y="88" width="8" height="10" rx="2" fill="#8C2A1F" />
          <circle cx="510" cy="104" r="17" fill="#F28B82" />
          <rect x="506" y="80" width="8" height="10" rx="2" fill="#8C2A1F" />
        </g>
      )}
    </svg>
  )
}
