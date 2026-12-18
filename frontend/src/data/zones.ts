import type { Tone } from '../lib/tones'

/**
 * The look of each module's "zone" on the Learn map. Keyed by module number.
 * Only presentation lives here: the real module content is in modules.ts.
 */
export interface ZoneTheme {
  name: string
  tagline: string
  tone: Tone
  scene: 'grove' | 'village' | 'market' | 'workshop' | 'square'
}

export const zoneThemes: Record<number, ZoneTheme> = {
  0: {
    name: 'Script Grove',
    tagline: 'Meet the letters hiding in the leaves.',
    tone: 'mint',
    scene: 'grove',
  },
  1: {
    name: 'Hello Village',
    tagline: 'Say hello and tell people who you are.',
    tone: 'sunshine',
    scene: 'village',
  },
  2: {
    name: 'Market Lane',
    tagline: 'Everyday words for everyday moments.',
    tone: 'coral',
    scene: 'market',
  },
  3: {
    name: 'Builder’s Workshop',
    tagline: 'Put words together into your own sentences.',
    tone: 'periwinkle',
    scene: 'workshop',
  },
  4: {
    name: 'Festival Square',
    tagline: 'Join in real conversations.',
    tone: 'terracotta',
    scene: 'square',
  },
}
