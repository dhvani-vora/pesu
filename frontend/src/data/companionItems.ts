import type { ItemDef } from '../types/gamification'

/**
 * The accessories the elephant can wear. The drawings live in
 * components/mascot/Accessories.tsx; this file holds names and unlock rules.
 */
export const companionItems: ItemDef[] = [
  {
    id: 'party-hat',
    slot: 'head',
    name: 'Party hat',
    description: 'For celebrating every little win.',
    unlock: { kind: 'free' },
  },
  {
    id: 'jasmine',
    slot: 'ear',
    name: 'Jasmine flowers',
    description: 'Fresh mallipoo, tucked behind the ear.',
    unlock: { kind: 'achievement', achievementId: 'lesson-graduate' },
  },
  {
    id: 'glasses',
    slot: 'face',
    name: 'Round glasses',
    description: 'For a very studious elephant.',
    unlock: { kind: 'achievement', achievementId: 'sharp-eyes' },
  },
  {
    id: 'bowtie',
    slot: 'neck',
    name: 'Mint bow tie',
    description: 'Smart and a little bit fancy.',
    unlock: { kind: 'free' },
  },
  {
    id: 'scarf',
    slot: 'neck',
    name: 'Cozy scarf',
    description: 'Warm, striped, and very soft.',
    unlock: { kind: 'level', level: 2 },
  },
]

export const slotLabels = {
  head: 'Head',
  ear: 'Ear',
  face: 'Face',
  neck: 'Neck',
} as const
