# AppleStore React app

This branch contains the React implementation in the repository-root `App.jsx`.
The Vite scaffold mounts that component without changing its existing page or
component structure.

## Requirements

- Node.js 20.19+ (or a compatible supported Node.js release)
- npm

## Local development

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

The production bundle is written to `dist/`.

## Browser smoke tests

Install the Chromium browser once:

```bash
npx playwright install chromium
npm run test:e2e
```

Playwright starts the Vite development server automatically on
http://127.0.0.1:4173 and checks the home, shop, and product-detail routes.

## Scope and safety

- `App.jsx` remains the source of the current UI implementation.
- `App.json` is not changed by this scaffold.
- Product content and checkout remain client-side demo data; no backend,
  payment provider, or production order submission is configured.
- This scaffold is intended for local development and CI verification only.
