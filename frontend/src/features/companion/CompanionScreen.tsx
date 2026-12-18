import { useState, type FormEvent } from 'react'
import { Mascot } from '../../components/mascot/Mascot'
import { Button } from '../../components/ui/Button'
import { CheckIcon, LockIcon } from '../../components/ui/icons'
import { Panel } from '../../components/ui/Panel'
import { TamilText } from '../../components/ui/TamilText'
import { companionItems, slotLabels } from '../../data/companionItems'
import type { ItemSlot, MascotExpression } from '../../types/companion'
import { isItemUnlocked, itemRequirement, levelFor } from '../learner/progress'
import { useLearner } from '../learner/useLearner'

const moods: { id: MascotExpression; label: string }[] = [
  { id: 'happy', label: 'Happy' },
  { id: 'cheer', label: 'Cheering' },
  { id: 'curious', label: 'Curious' },
  { id: 'sleepy', label: 'Sleepy' },
  { id: 'pout', label: 'Pouty' },
]

const slots: ItemSlot[] = ['head', 'ear', 'face', 'neck']

/** Companion: meet, rename and dress up the elephant. */
export function CompanionScreen() {
  const { state, today, renameCompanion, equip } = useLearner()
  const [mood, setMood] = useState<MascotExpression>('happy')
  const [draftName, setDraftName] = useState(state.companionName)
  const level = levelFor(state.xp)
  const anyWorn = slots.some((slot) => state.outfit[slot])

  function saveName(event: FormEvent) {
    event.preventDefault()
    renameCompanion(draftName)
  }
  const nameChanged =
    draftName.trim() !== '' && draftName.trim().slice(0, 16) !== state.companionName

  return (
    <div className="space-y-6">
      <h1 className="sr-only">Companion</h1>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        {/* Stage */}
        <Panel
          tone="periwinkle"
          className="flex flex-col items-center self-start p-5 sm:p-6 lg:sticky lg:top-8"
        >
          <p className="text-sm font-extrabold tracking-wide text-periwinkle-ink uppercase">
            Your companion
          </p>
          <Mascot
            animated
            expression={mood}
            outfit={state.outfit}
            label={`${state.companionName}, looking ${moods.find((m) => m.id === mood)?.label.toLowerCase()}`}
            className="mt-2 h-auto w-full max-w-72"
          />
          <h2 className="text-3xl font-black">{state.companionName}</h2>
          <p className="text-center font-bold text-ink-muted">
            Level {level.level}: {level.companionStage}. The default name{' '}
            <TamilText>குட்டி</TamilText> (Kutti) means &ldquo;little one&rdquo;.
          </p>

          <form onSubmit={saveName} className="mt-5 w-full">
            <label htmlFor="companion-name" className="block text-sm font-extrabold">
              Name your companion
            </label>
            <div className="mt-1 flex gap-2">
              <input
                id="companion-name"
                value={draftName}
                onChange={(e) => setDraftName(e.target.value)}
                maxLength={16}
                className="min-h-12 min-w-0 flex-1 rounded-2xl border-2 border-line bg-page px-4 text-lg font-bold"
              />
              <Button type="submit" size="sm" disabled={!nameChanged}>
                Save
              </Button>
            </div>
          </form>
        </Panel>

        <div className="space-y-6">
          {/* Moods */}
          <Panel tone="neutral" className="p-5">
            <h2 className="text-xl font-black">Moods</h2>
            <p className="mt-1 text-ink-muted">
              Try them out. {state.companionName} makes the pouty face when an answer is wrong, to
              say &ldquo;let&rsquo;s try again!&rdquo;
            </p>
            <div role="group" aria-label="Preview a mood" className="mt-3 flex flex-wrap gap-2">
              {moods.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={mood === m.id}
                  onClick={() => setMood(m.id)}
                  className={`min-h-11 cursor-pointer rounded-2xl border-2 px-4 font-extrabold ${
                    mood === m.id
                      ? 'border-periwinkle-edge bg-periwinkle text-ink'
                      : 'border-line bg-page hover:bg-surface-strong'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </Panel>

          {/* Wardrobe */}
          <Panel tone="neutral" className="p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xl font-black">Wardrobe</h2>
              {anyWorn && (
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => slots.forEach((slot) => equip(slot, null))}
                >
                  Take everything off
                </Button>
              )}
            </div>
            <p className="mt-1 text-ink-muted">
              Items are earned by learning, never bought. Locked items show what unlocks them.
            </p>
            <div className="mt-4 space-y-5">
              {slots.map((slot) => (
                <section key={slot} aria-labelledby={`slot-${slot}`}>
                  <h3
                    id={`slot-${slot}`}
                    className="mb-2 text-sm font-extrabold tracking-wide uppercase text-ink-muted"
                  >
                    {slotLabels[slot]}
                  </h3>
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {companionItems
                      .filter((item) => item.slot === slot)
                      .map((item) => {
                        const unlocked = isItemUnlocked(item, state, today)
                        const worn = state.outfit[slot] === item.id
                        return (
                          <li
                            key={item.id}
                            className={`flex items-center gap-3 rounded-2xl border-2 p-3 ${
                              worn ? 'border-mint-edge bg-mint-soft' : 'border-line bg-page'
                            }`}
                          >
                            <span className={unlocked ? '' : 'opacity-50 grayscale'}>
                              <Mascot outfit={{ [slot]: item.id }} className="h-20 w-20" />
                            </span>
                            <div className="min-w-0 flex-1">
                              <p className="font-extrabold">{item.name}</p>
                              {unlocked ? (
                                <Button
                                  size="sm"
                                  variant={worn ? 'secondary' : 'primary'}
                                  aria-pressed={worn}
                                  onClick={() => equip(slot, worn ? null : item.id)}
                                >
                                  {worn ? (
                                    <>
                                      <CheckIcon className="mr-1 h-4 w-4" /> Wearing
                                    </>
                                  ) : (
                                    'Wear'
                                  )}
                                </Button>
                              ) : (
                                <p className="flex items-start gap-1.5 text-sm font-bold text-ink-muted">
                                  <LockIcon className="mt-0.5 h-4 w-4 shrink-0" />
                                  {itemRequirement(item)}
                                </p>
                              )}
                            </div>
                          </li>
                        )
                      })}
                  </ul>
                </section>
              ))}
            </div>
          </Panel>
        </div>
      </div>
    </div>
  )
}
