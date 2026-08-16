# TFT_18_HELPER

Personal learning project: a small static React/Vite wiki/helper for TFT Set 18.

## Tech
- React + Vite
- JavaScript
- React Router
- Plain CSS
- Static JSON data in `public/data/`

## Run in VS Code

```bash
npm install
npm run dev
```

Build production files:

```bash
npm run build
```

Preview the build:

```bash
npm run preview
```

## Data policy

The original supplied JSON files are copied into `public/data/` without editing their contents. The app resolves references in code so components do not hard-code TFT entities.

- `public/data/Set18.json`
- `public/data/comps.json`
- `public/data/items_processed.json`

The supplied processed statistics file contains data from multiple set/ID formats. The repository only uses entries that can be resolved against the Set 18 data or the comp references; unresolved values are shown as `N/A` instead of being fabricated.

## Deployment

This is a static frontend and can be deployed to GitHub Pages, Cloudflare Pages, or Vercel. No server or database is required at this stage.

For static hosting with client-side routes, configure the host to fall back to `index.html` when needed.
