/** Where an accessory is worn. One item can be equipped per slot. */
export type ItemSlot = 'head' | 'ear' | 'face' | 'neck'

export type ItemId = 'party-hat' | 'jasmine' | 'glasses' | 'scarf' | 'bowtie'

/** The elephant's moods. "pout" is the sad face shown after a wrong answer. */
export type MascotExpression = 'happy' | 'cheer' | 'curious' | 'sleepy' | 'pout'

/** What the elephant is currently wearing (null = nothing in that slot). */
export type Outfit = Partial<Record<ItemSlot, ItemId | null>>
