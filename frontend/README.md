# Pesu — frontend

React + TypeScript + Vite + Tailwind CSS (v4).

## Commands

Run these from inside `frontend/`:

| Command | What it does |
|---|---|
| `npm install` | Install dependencies (once, and after pulling changes to `package.json`) |
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Type-check, then create the production build in `dist/` |
| `npm run preview` | Serve the production build locally to check it |
| `npm run lint` | Lint the code with oxlint |

## Folder structure

```
src/
  main.tsx            Entry point: mounts <App /> into index.html
  App.tsx             Wraps everything in the learner store; picks the screen from the URL
  index.css           Tailwind import, design tokens (colors, fonts), animations, global styles
  components/
    layout/           AppShell: sidebar (desktop) + top bar and bottom tabs (phones)
    mascot/           The elephant (Mascot.tsx) and her accessories. Self-contained, so swappable
    ui/               Reusable pieces: Button, Panel, ProgressBar, StatPill, SpeechBubble,
                      LevelBadge, Confetti, PhraseCard, TamilText, icons
  features/
    home/             Home screen
    learn/            Learn screen: the journey map and its illustrated zones
    companion/        Companion screen: name, moods, wardrobe
    rewards/          Rewards screen + the quest list shared with Home
    profile/          Profile screen: stats, settings, reset
    lesson/           The lesson player: intro, letter cards, practice, celebration
    learner/          The game brain: saved progress, XP/level/streak/quest rules
  data/
    modules.ts        The five modules
    lessons/          Lesson content as plain data (one file per lesson)
    gamification.ts   XP values, levels, daily quests, weekly challenges, achievements
    companionItems.ts Accessories and what unlocks them
    zones.ts          The look of each module's zone on the map
  lib/
    hashRoute.ts      Tiny URL-hash router (#/ #/learn #/companion #/rewards #/profile #/lessons/<id>)
    tones.ts          Shared color "tones" for panels, chips and map nodes
    shuffle.ts        Randomizes question and answer order
  types/              Shared TypeScript types
```

Rule of thumb: if something is reused across screens, it goes in `components/`.
If it belongs to one area of the product, it goes in `features/<name>/`.

## How the game works

All the rules live in `src/features/learner/progress.ts` as plain functions. Screens never
calculate XP themselves; they ask the learner store (`useLearner()`).

- **Saved on this device only.** Progress is stored in the browser (`localStorage`, key
  `pesu.learner.v1`) by `features/learner/storage.ts`. There is no server or sign-in yet. When a
  backend arrives, that one file is what changes.
- **Only real learning earns XP.** A question pays out once, the first time it is answered
  correctly (10 XP first try, 5 after a miss). Finishing a lesson for the first time pays a bonus.
  Replaying still counts toward quests and streaks, but can't farm XP.
- **Streaks are gentle.** Learning today, or yesterday, keeps a streak alive. It resets only after a
  whole day is missed.
- **Quests, challenges, achievements, items** are defined in `data/gamification.ts` and
  `data/companionItems.ts`. Edit numbers there to rebalance. Progress for all of them is
  calculated from the saved activity, so nothing can drift out of sync.
- **The elephant** reacts to answers (curious, cheering, and a sad pout after a wrong answer).

## Replacing the elephant artwork

Everything about her looks is in `components/mascot/`. Keep the props of `<Mascot>` (`expression`,
`outfit`, `label`, `className`, `animated`) and you can drop in a different illustration without
touching any screen.

## Adding a lesson

Lessons are data. The lesson screens never need editing to add content.

1. Create `src/data/lessons/<your-lesson>.ts` exporting a `Lesson` (see `types/lesson.ts` and
   `meet-the-vowels.ts` as the example). Practice questions can be generated from the letters
   with `buildRecognitionExercises`.
2. Add it to the `lessons` array in `src/data/lessons/index.ts`.
3. List its id in the module's `lessonIds` in `src/data/modules.ts`. The dashboard link appears.

To add letters to an existing lesson, add entries to its `letters` array. Practice questions
update automatically.

## Conventions

- **Tamil text** always goes through `<TamilText>`, so it gets `lang="ta"` and the Tamil font.
  Never put Tamil script inside a sentence string in lesson data: use the dedicated `tamil` fields.
- **Colors and fonts** are defined once in `src/index.css` under `@theme`, named by role
  (`bg-page`, `bg-surface`, `text-ink`, `bg-accent`) plus four playful accents, each with
  `-soft`, `-edge` and `-ink` shades (`bg-mint-soft`, `text-periwinkle-ink`...). Use an accent's
  `-ink` shade for small text only on the page or on its own `-soft` tint, where contrast is checked.
  Components never use hex values (the elephant's artwork is the one exception).
- **Dark theme** tokens exist in `index.css` but are not switched on yet (they apply when
  `<html data-theme="dark">` is set).
- **Buttons** use `<Button>`: `href` renders a link, otherwise a real `<button>`.
- **No placeholder AI.** Anything not built yet is labelled as such in the UI.

## Deploying (Vercel)

The app lives in a subfolder, so when importing the repo in Vercel set
**Root Directory** to `frontend`. Vercel detects Vite automatically
(build command `npm run build`, output directory `dist`).
