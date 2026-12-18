import type { ItemId } from '../../types/companion'

/**
 * The drawings for each accessory, in the same coordinate space as the
 * elephant (a 260 x 260 square). Only the artwork lives here. Names and
 * unlock rules live in data/companionItems.ts.
 */

export function PartyHat() {
  return (
    <g transform="rotate(9 130 58)">
      <path d="M98 62 L130 -2 L162 62 Q130 72 98 62 Z" fill="#F5C84C" />
      <path d="M110 40 L150 40 L156 52 Q130 60 104 52 Z" fill="#F28B82" />
      <path d="M121 18 L139 18 L143 28 Q130 32 117 28 Z" fill="#F28B82" />
      <path d="M98 62 Q130 72 162 62 L162 66 Q130 78 98 66 Z" fill="#BC993D" opacity=".55" />
      <ellipse cx="130" cy="64" rx="34" ry="8" fill="#8B9DEB" />
      <ellipse cx="130" cy="62" rx="34" ry="6" fill="#B3BFF4" />
      <circle cx="130" cy="-2" r="9" fill="#F28B82" />
      <circle cx="127" cy="-5" r="3" fill="#fff" opacity=".6" />
    </g>
  )
}

function Jasmine({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse
          key={a}
          cx="0"
          cy="-7"
          rx="4.6"
          ry="7"
          fill="#FFFDF7"
          stroke="#E9E0CC"
          strokeWidth="1"
          transform={`rotate(${a})`}
        />
      ))}
      <circle r="3.2" fill="#F5C84C" />
    </g>
  )
}

export function JasmineFlowers() {
  return (
    <g>
      <ellipse cx="200" cy="82" rx="14" ry="6" fill="#4F9A7F" transform="rotate(-30 200 82)" />
      <ellipse cx="226" cy="86" rx="14" ry="6" fill="#3F8369" transform="rotate(25 226 86)" />
      <Jasmine x={208} y={68} scale={1.1} />
      <Jasmine x={192} y={84} scale={0.9} />
      <Jasmine x={226} y={80} scale={0.95} />
    </g>
  )
}

export function RoundGlasses() {
  return (
    <g fill="none" stroke="#2B2118" strokeWidth="4.5" strokeLinecap="round">
      <circle cx="102" cy="106" r="21" fill="#FFFFFF" fillOpacity=".18" />
      <circle cx="158" cy="106" r="21" fill="#FFFFFF" fillOpacity=".18" />
      <path d="M123 104 Q130 98 137 104" />
      <path d="M81 102 L66 98 M179 102 L194 98" />
      <path d="M90 96 Q96 90 104 90" stroke="#fff" strokeWidth="3" opacity=".7" />
    </g>
  )
}

export function Scarf() {
  return (
    <g>
      <path d="M170 184 L190 232 L166 238 L152 190 Z" fill="#F28B82" />
      <path d="M176 206 L184 228 L169 232 L163 211 Z" fill="#F5C84C" opacity=".9" />
      <path d="M72 168 Q130 206 188 168 L192 188 Q130 226 68 188 Z" fill="#F28B82" />
      <path d="M72 168 Q130 206 188 168 L190 178 Q130 216 70 178 Z" fill="#fff" opacity=".18" />
      {[92, 116, 144, 168].map((x) => (
        <path
          key={x}
          d={`M${x - 6} 186 Q${x} 202 ${x + 6} 187 L${x + 8} 194 Q${x} 210 ${x - 8} 193 Z`}
          fill="#F5C84C"
          opacity=".85"
        />
      ))}
    </g>
  )
}

export function Bowtie() {
  return (
    <g>
      <path d="M130 198 L92 182 Q86 204 92 220 Z" fill="#77BFA3" />
      <path d="M130 198 L168 182 Q174 204 168 220 Z" fill="#77BFA3" />
      <path d="M130 198 L98 186 Q94 200 97 212 Z" fill="#fff" opacity=".22" />
      <path d="M130 198 L92 182 Q86 204 92 220 Z" fill="none" stroke="#62937C" strokeWidth="2.5" />
      <path d="M130 198 L168 182 Q174 204 168 220 Z" fill="none" stroke="#62937C" strokeWidth="2.5" />
      <circle cx="130" cy="201" r="9" fill="#62937C" />
    </g>
  )
}

/** Looks up the drawing for an item id. */
export function Accessory({ id }: { id: ItemId }) {
  switch (id) {
    case 'party-hat':
      return <PartyHat />
    case 'jasmine':
      return <JasmineFlowers />
    case 'glasses':
      return <RoundGlasses />
    case 'scarf':
      return <Scarf />
    case 'bowtie':
      return <Bowtie />
  }
}
