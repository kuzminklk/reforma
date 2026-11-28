# QA reports

Visual, functional and accessibility verification of «Reforma».

| Report                                       | Scope                                                                                                      |
| -------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| [2026-11-28-launch.md](2026-11-28-launch.md) | Pre-launch audit: build, three locales, screenshots, accessibility, interactions, live Vercel verification |

## How the QA is run

The QA pass is performed against a production build in a private dist directory
so it does not disturb other builds in the shared workspace:

```bash
NEXT_DIST_DIR=.next-qa pnpm build
NEXT_DIST_DIR=.next-qa pnpm start -p 3205
# then in another shell:
curl -sI http://localhost:3205/ru
```

Automated commands that back the report:

```bash
pnpm check                     # typecheck + lint + i18n parity + content contract + tests
NEXT_DIST_DIR=.next-qa pnpm build
NEXT_DIST_DIR=.next-qa pnpm start -p 3205
```

Browser checks use headless Google Chrome driven over the Chrome DevTools
Protocol: viewports are scrolled section by section (waits reveal transitions),
viewport captures are stitched into a full-page image, and the per-section
screenshots are cropped from it. `desktop-hero.jpg` is a viewport capture.
Screenshots are committed as JPEG to keep the repository small. A single
viewport capture can also be taken with:

```bash
google-chrome --headless --no-sandbox --disable-gpu --hide-scrollbars \
  --window-size=1440,1000 \
  --screenshot=/tmp/desktop-hero.png \
  http://localhost:3205/ru
```

## Screenshot convention

`docs/qa/screenshots/v2/` holds the current v2 captures; the parent
`docs/qa/screenshots/` keeps the v1 launch evidence. Both hold real captures
(never mock-ups) at:

| Name prefix | Viewport               |
| ----------- | ---------------------- |
| `desktop-`  | 1440 px viewport width |
| `tablet-`   | 834 px viewport width  |
| `mobile-`   | 390 px viewport width  |
| `live-`     | production URL         |

Sections captured: hero, about, services, team, gallery, reviews, contact,
footer, plus the mobile menu and the gallery lightbox where the interaction can
be captured. File names are lower-case kebab-case (`desktop-hero.jpg`,
`mobile-menu.jpg`, `desktop-lightbox.jpg`). Files are JPEG (quality 82–84) to
keep the repository small; section images are cropped from stitched full-page
captures taken after scrolling every section into view and waiting for the
reveal transitions.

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
