# QA reports

Visual, functional and accessibility verification of «Reforma».

| Report          | Scope                                                                                                          |
| --------------- | -------------------------------------------------------------------------------------------------------------- |
| _No report yet_ | The pre-launch QA report (`2026-11-28-launch.md`) will be added after the build, visual and cross-locale pass. |

## How the QA is run

The QA pass is performed against a production build in a private dist directory
so it does not disturb other builds in the shared workspace:

```bash
NEXT_DIST_DIR=.next-qa pnpm build
NEXT_DIST_DIR=.next-qa pnpm start -p 3103
# then in another shell:
curl -sI http://localhost:3103/ru
```

Automated commands that back the report:

```bash
pnpm typecheck
pnpm lint
pnpm check:i18n
pnpm test
NEXT_DIST_DIR=.next-qa pnpm build
```

Browser checks use headless Google Chrome. Screenshots are captured with:

```bash
google-chrome --headless --disable-gpu --hide-scrollbars \
  --window-size=1440,2400 \
  --screenshot=docs/qa/screenshots/desktop-hero.png \
  http://localhost:3103/ru
```

## Screenshot convention

`docs/qa/screenshots/` holds real captures (never mock-ups) at:

| Name prefix | Viewport    |
| ----------- | ----------- |
| `desktop-`  | 1440 × 2400 |
| `tablet-`   | 834 × 2200  |
| `mobile-`   | 390 × 2200  |

Sections captured: hero, about, services, team, gallery, reviews, contact,
footer, plus the mobile menu and the gallery lightbox where the interaction can
be captured. File names are lower-case kebab-case (`desktop-hero.png`,
`mobile-menu.png`, `desktop-lightbox.png`).

## Report checklist

Every report records:

1. Environment (build id/date, Node/pnpm versions, Chrome version, viewports,
   reduced-motion state).
2. Automated results table (typecheck, lint, i18n, tests, build).
3. The locale verification table: `/ru`, `/be`, `/en` — status, `<html lang>`,
   title, canonical, `hreflang`, no untranslated leakage.
4. Screenshot index with links.
5. Accessibility and interaction pass (keyboard, headings, alt text, contrast,
   focus, reduced motion, overflow).
6. Known limitations and a prioritized defect list for the Lead, with file:line
   references where possible.
