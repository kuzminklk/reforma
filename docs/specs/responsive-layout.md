# Responsive layout

Status: implemented (v2 — QA-verified 2026-11-28)
Owner: Lead / designer
Related: [visual language](../design/visual-language.md) | [typography](../design/typography.md) |
[accessibility](accessibility.md) | [tokens.css](../../src/styles/tokens.css)

## Problem

Most visits happen on a phone, but the editorial design lives on generous
desktop whitespace. The same page must feel intentional from a 360 px phone to a
1920 px monitor, never scroll horizontally and never hide content behind an
interaction that only works on hover.

## Approach

Mobile-first, fluid, token-driven. The global layout is defined by CSS custom
properties in [`src/styles/tokens.css`](../../src/styles/tokens.css); each
section's CSS Module adds its own media queries on top. There are no fixed
pixel widths for content containers and no JavaScript layout measurement.

### Fluid tokens

| Token                | Value                             | Role                         |
| -------------------- | --------------------------------- | ---------------------------- |
| `--container`        | `86rem` (1376 px)                 | content max width            |
| `--container-narrow` | `58rem` (928 px)                  | long-form measure            |
| `--gutter`           | `clamp(1.15rem, 4vw, 3.5rem)`     | horizontal page padding      |
| `--section-y`        | `clamp(4.5rem, 9vw, 8.5rem)`      | vertical section rhythm      |
| `--header-h`         | `4.75rem`                         | fixed header height          |
| `--header-offset`    | `clamp(0.6rem, 1.6vw, 1.1rem)`    | inset of the floating header |
| `--fs-hero`          | `clamp(2.9rem, 8vw, 6.9rem)`      | hero `h1`                    |
| `--fs-display`       | `clamp(2.3rem, 5.2vw, 4.5rem)`    | section titles               |
| `--fs-h2`            | `clamp(1.85rem, 3.4vw, 3rem)`     | secondary headings           |
| `--fs-h3`            | `clamp(1.2rem, 1.7vw, 1.55rem)`   | card titles                  |
| `--fs-lead`          | `clamp(1.02rem, 1.3vw, 1.22rem)`  | leads/intros                 |
| `--fs-body`          | `clamp(0.98rem, 1.05vw, 1.06rem)` | body copy                    |
| `--fs-small`         | `clamp(0.83rem, 0.9vw, 0.9rem)`   | secondary text               |
| `--fs-label`         | `clamp(0.66rem, 0.72vw, 0.74rem)` | uppercase tracking labels    |
| `--section-y`        | see above                         | section padding block        |

Radii (`--radius-xs` 0.5rem → `--radius-lg` 2rem, `--radius-pill` 999px) and
shadows are shared too; sections do not invent their own.

### Layout matrix

| Viewport     | Expected composition                                                                                                                                                       |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 360–389 px   | single column everywhere; stacked hero (type first, portrait after the lead); header shows logo + locale + menu trigger; horizontal tab strip for services; 1-column grids |
| 390–767 px   | single column with more generous gutters; masonry gallery gains a 2-column rhythm where the aspect ratios allow it; footer stacks into short columns                       |
| 768–1023 px  | two-column editorial blocks start (About text/imagery, Contact info/booking card); master cards and gallery expand; navigation can appear in the header bar                |
| 1024–1279 px | full desktop header with centred navigation and CTA; 3-column card grids; gallery spans; wider hero composition                                                            |
| 1280–1919 px | content settles into the 84rem container; section rhythm reaches its max padding                                                                                           |
| 1920 px+     | container stays capped at 84rem, centred, extra space becomes breathing room                                                                                               |

v2 is mobile-first with per-section breakpoints in each `Component.module.css`
(the most used are `640px`, `768px`, `960px`, `1024px`, `1100px`, `1240px` and
the `64rem`/`72rem`/`84rem` header steps). The grid matrix: 1 column at 360–639,
2 columns at 640–959 (cards/gallery), 3–4 columns for galleries from 768/1200,
full desktop composition from 1024/1240. The QA matrix checks 360, 390, 768 and
1440 px; 834 and 1440 are the screenshot widths for tablet/desktop.

## Behaviour

1. `.container` centres content at `max-width: var(--container)` with
   `padding-inline: var(--gutter)`; every section uses it (the ticker and some
   decorative bands may deliberately bleed full-width inside `overflow-x: clip`).
2. `body` sets `overflow-x: clip` and images are `max-width: 100%`; the page must
   never show a horizontal scrollbar at any tested width, including at 200%
   zoom.
3. Headings wrap with `text-wrap: balance`; paragraphs use `text-wrap: pretty`.
   Long Belarusian and English words are allowed to wrap; no heading is clipped.
4. The fixed header reserves space through `scroll-padding-top` on `html`, so
   anchor jumps do not hide section titles under the header.
5. On phones the header collapses navigation into the full-screen mobile menu;
   the menu's items are full-width, comfortable tap targets (44 px+).
6. Services tabs scroll horizontally inside their own strip when the five
   category labels do not fit; this internal scroll must not leak to the page.
7. The gallery uses a responsive masonry-style grid with varied spans. Each
   `next/image` has a correct `sizes` attribute matching the number of columns at
   each breakpoint, and lazy loading below the fold.
8. Images use the configured `deviceSizes`
   (`420, 640, 828, 1080, 1280, 1600, 1920`) and `imageSizes`
   (`96, 160, 256, 384`) with AVIF/WebP negotiation from `next.config.ts`.
9. Touch targets: buttons are at least 2.55rem (41 px) tall for small variants
   and 3.15rem (50 px) for default variants; icon-only controls are padded to
   at least 44×44 px.
10. Footer columns collapse to a single column on phones and spread to several
    columns on desktop; the footer stays reachable by scrolling (not fixed).
11. Content order is meaningful in the DOM and matches the visual order at every
    breakpoint; no CSS reordering puts a later section before an earlier one for
    screen-reader users.
12. The site is checked under `prefers-reduced-motion` and with JavaScript
    disabled: layout must hold without the reveal enhancement.

## Acceptance criteria

- [x] No horizontal page overflow at 360, 390, 768, 1024, 1280, 1440 and
      1920 px.
- [x] The hero, about collage, services tabs/lists, master cards, gallery,
      reviews, contact block and footer all reflow without clipped content.
- [x] Images reserve their aspect ratio and cause no cumulative layout shift.
- [x] The mobile menu, locale switcher and lightbox fit within the viewport at
      390 px.
- [x] Text scales through the fluid tokens; no section uses a hard-coded font
      size for headings.
- [x] Keyboard focus order matches the visual order at every breakpoint.
- [x] Full weekly hours, address and phone remain readable on 360 px.

## Out of scope

- Native app layouts, print stylesheets or email templates.
- A separate tablet art direction; tablet uses the same editorial system.
- Container queries (media queries are sufficient for this page).

## Verification

Headless-Chrome screenshots per section at 1440, 834 and 390 px (after scrolling
each section into view and waiting for reveals), plus DOM overflow checks at
360/390/768/1440 px on all three locales. 2026-11-28 v2 result: 12/12
combinations had `documentElement.scrollWidth === clientWidth` (no horizontal
page scroll); 41 screenshots captured, including the mobile menu, lightbox,
sticky booking and live EN captures. See
[docs/qa/2026-11-28-v2-redesign.md](../qa/2026-11-28-v2-redesign.md).
