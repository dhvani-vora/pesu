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
  App.tsx             App shell: skip link, header, <main>, footer
  index.css           Tailwind import, design tokens (colors, fonts), global styles
  components/
    layout/           Page chrome used on every screen (header, footer)
    ui/               Small reusable pieces (Button, TamilText, PhraseCard)
  features/
    dashboard/        Everything for the landing/dashboard screen
  data/               Static content (the module list, for now)
  types/              Shared TypeScript types
```

Rule of thumb: if something is reused across screens, it goes in `components/`.
If it belongs to one area of the product, it goes in `features/<name>/`.

## Conventions

- **Tamil text** always goes through `<TamilText>`, so it gets `lang="ta"` and the Tamil font.
- **Colors and fonts** are defined once in `src/index.css` under `@theme`, named by role
  (`bg-page`, `bg-surface`, `text-ink`, `text-ink-muted`, `bg-accent`...). Components never use hex values.
- **Dark theme** tokens exist in `index.css` but are not switched on yet (they apply when
  `<html data-theme="dark">` is set).
- **Buttons** use `<Button>`: `href` renders a link, otherwise a real `<button>`.
- **No placeholder AI.** Anything not built yet is labelled as such in the UI.

## Deploying (Vercel)

The app lives in a subfolder, so when importing the repo in Vercel set
**Root Directory** to `frontend`. Vercel detects Vite automatically
(build command `npm run build`, output directory `dist`).
