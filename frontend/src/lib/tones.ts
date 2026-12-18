/**
 * Color "tones" shared by panels, chips and map nodes.
 *
 * Full class names are written out on purpose: Tailwind finds classes by
 * scanning for complete strings, so they can't be built piece by piece.
 */
export type Tone = 'sunshine' | 'mint' | 'coral' | 'periwinkle' | 'terracotta' | 'neutral'

export interface ToneStyle {
  /** Solid fill with readable espresso/cream text on top. */
  solid: string
  /** Pale panel background. */
  soft: string
  /** Panel border. */
  border: string
  /** Chunky bottom edge for panels and buttons. */
  edge: string
  /** Solid fill only (progress bars, dots). */
  fill: string
  /** Small label text in this tone (AA on page and on this tone's soft tint). */
  label: string
}

export const toneStyles: Record<Tone, ToneStyle> = {
  sunshine: {
    fill: 'bg-sunshine',
    solid: 'bg-sunshine text-ink',
    soft: 'bg-sunshine-soft',
    border: 'border-sunshine-edge/40',
    edge: 'shadow-[0_4px_0_0_var(--color-sunshine-edge)]',
    label: 'text-sunshine-ink',
  },
  mint: {
    fill: 'bg-mint',
    solid: 'bg-mint text-ink',
    soft: 'bg-mint-soft',
    border: 'border-mint-edge/40',
    edge: 'shadow-[0_4px_0_0_var(--color-mint-edge)]',
    label: 'text-mint-ink',
  },
  coral: {
    fill: 'bg-coral',
    solid: 'bg-coral text-ink',
    soft: 'bg-coral-soft',
    border: 'border-coral-edge/40',
    edge: 'shadow-[0_4px_0_0_var(--color-coral-edge)]',
    label: 'text-coral-ink',
  },
  periwinkle: {
    fill: 'bg-periwinkle',
    solid: 'bg-periwinkle text-ink',
    soft: 'bg-periwinkle-soft',
    border: 'border-periwinkle-edge/40',
    edge: 'shadow-[0_4px_0_0_var(--color-periwinkle-edge)]',
    label: 'text-periwinkle-ink',
  },
  terracotta: {
    fill: 'bg-accent',
    solid: 'bg-accent text-on-accent',
    soft: 'bg-terracotta-soft',
    border: 'border-accent/30',
    edge: 'shadow-[0_4px_0_0_var(--color-accent-active)]',
    label: 'text-accent-hover',
  },
  neutral: {
    fill: 'bg-ink-muted',
    solid: 'bg-surface-strong text-ink',
    soft: 'bg-surface',
    border: 'border-line',
    edge: 'shadow-[0_4px_0_0_var(--color-line)]',
    label: 'text-ink-muted',
  },
}
