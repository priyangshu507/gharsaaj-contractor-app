# Gharsaaj Contractor App (Next.js)

Frontend-only mobile app showcase: 24 screens for site work, milestones, estimates,
approvals and payments, for Designer, Client and Contractor roles.
Two views: **All 24** (gallery) and **Interactive** (clickable phone prototype).
English and Hindi supported.

## Tech
- Next.js 16 (App Router), React 19, plain JavaScript
- Plain CSS (`src/app/globals.css`), fonts via `next/font` (Montserrat, Noto Sans Devanagari)
- No backend, no database

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
```

Production check:
```bash
npm run build
npm run start
```

## Structure
```
src/
  app/
    layout.js        fonts + metadata
    page.js          page composition
    globals.css      all styles
  components/
    Header.js        logo, role switch, view switch
    Screens.js       containers for gallery / prototype / toast
    AppRoot.js       client component, starts the app after mount
  lib/
    app.js           screen rendering + interactions
```

## Note
Fonts are downloaded from Google Fonts at build time, so the first
`npm run build` needs an internet connection.
