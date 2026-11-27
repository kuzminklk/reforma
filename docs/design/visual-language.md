# Visual language

Status: implemented
Owner: designer / Lead
Related: [typography](typography.md) | [design brief](brief.md) |
[ADR 0004](../decisions/0004-warm-sand-editorial-design-language.md) |
[ADR 0005](../decisions/0005-image-sourcing-and-processing.md) |
[tokens](../../src/styles/tokens.css) | [shared components](../../src/styles/components.css)

> A warm sand editorial world: cream paper, near-black ink, one terracotta
> accent and real work photography.

This document describes the design system as implemented in
`src/styles/tokens.css`, `src/styles/base.css` and
`src/styles/components.css`. The reference screenshots and the original brief
are Lead-owned and live in [`brief.md`](brief.md) and
[`reference/`](reference/).

## Principles

1. **Warm, not cold.** Sand/cream surfaces and warm near-black ink. No blue-grey,
   no sterile white; the page should feel like printed paper.
2. **One accent, used sparingly.** Terracotta `#b1512f` marks labels, links,
   hover states and small script accents. It is never a background for large
   areas and never competes with the photography.
3. **Editorial hierarchy.** Oversized headlines, generous whitespace, small
   uppercase tracked labels, thin rules and asymmetric image/text
   compositions. Hierarchy comes from scale and space, not from colour variety.
4. **Real work, not stock.** The imagery is the salon's own photography
   (ADR 0005). No stock photos, no AI-generated faces, no invented portfolio.
5. **Human touches.** Handwritten Caveat accents (`reforma`, «наши услуги») and
   Cormorant italic quotes soften the otherwise strict editorial grid.
6. **Restraint in motion.** Slow fades, a quiet marquee, small hover lifts.
   Nothing bounces, nothing flashes; reduced-motion users get a static page.

## Palette

All colours are defined once in [`tokens.css`](../../src/styles/tokens.css).
There is no second palette: surfaces, text and accent derive from these values,
and the dark scope flips the same variables.

| Group  | Token           | Value     | Role                                      |
| ------ | --------------- | --------- | ----------------------------------------- |
| Sand   | `--sand-50`     | `#fbf6ef` | page background, light surfaces           |
|        | `--sand-100`    | `#f6eee3` | alternate section surface                 |
|        | `--sand-200`    | `#efe3d3` | nested cards on sand                      |
|        | `--sand-300`    | `#e4d3be` | borders/eyebrows on light                 |
|        | `--sand-400`    | `#d3bca3` | deepest sand accent                       |
|        | `--cream`       | `#fffdf8` | cards, buttons text on dark               |
| Ink    | `--ink-950`     | `#161110` | primary text, dark sections, footer       |
|        | `--ink-900`     | `#221b18` | dark section variation                    |
|        | `--ink-800`     | `#2f2622` | raised dark surface                       |
|        | `--ink-700`     | `#3d322c` | strong ink lines on dark                  |
|        | `--ink-500`     | `#6d5c50` | muted body text on light                  |
|        | `--ink-400`     | `#94827a` | faint metadata on light (large text only) |
|        | `--ink-300`     | `#b9a99e` | muted text on dark                        |
| Accent | `--accent`      | `#b1512f` | labels, links, focus ring, CTAs, script   |
|        | `--accent-deep` | `#8e3e22` | hover/pressed accent                      |
|        | `--accent-soft` | `#d98a66` | accent on dark / soft accents             |
|        | `--accent-wash` | `#f0d9c9` | subtle accent tint                        |

### Semantic tokens

Components consume semantic tokens, not raw palette values:

| Token             | Light value           | Dark scope (`[data-theme='dark']`) |
| ----------------- | --------------------- | ---------------------------------- |
| `--bg`            | `--sand-50`           | `--ink-950`                        |
| `--bg-alt`        | `--sand-100`          | `--ink-900`                        |
| `--surface`       | `--cream`             | `--ink-900`                        |
| `--text`          | `--ink-950`           | `--sand-50`                        |
| `--text-muted`    | `--ink-500`           | `--ink-300`                        |
| `--text-faint`    | `--ink-400`           | `--ink-400`                        |
| `--border`        | `rgb(22 17 16 / 12%)` | `rgb(251 246 239 / 14%)`           |
| `--border-strong` | `rgb(22 17 16 / 22%)` | `rgb(251 246 239 / 26%)`           |
| `--accent`        | `#b1512f`             | `#d07a52`                          |

Dark sections are declared with `data-theme="dark"` on the `<section>` (always
combined with `.section--dark`), so every nested component flips automatically.
The header and footer are dark-on-light or dark surfaces only.

### Contrast (WCAG 2.2 AA)

| Pair                                   | Ratio   | Usage                                     |
| -------------------------------------- | ------- | ----------------------------------------- |
| `--ink-950` on `--sand-50`             | 17.41:1 | primary text on light                     |
| `--ink-950` on `--sand-100`            | 16.28:1 | primary text on alt sections              |
| `--ink-500` on `--sand-50`             | 5.92:1  | muted body text on light                  |
| `--ink-500` on `--sand-100`            | 5.54:1  | muted body text on alt sections           |
| `--accent` on `--sand-50`              | 4.78:1  | accent labels/links                       |
| `--cream` on `--accent`                | 5.05:1  | primary button text                       |
| `--sand-50` on `--ink-950`             | 17.41:1 | text on dark sections/footer              |
| `--ink-300` on `--ink-950`             | 8.23:1  | muted text on dark                        |
| dark accent (`#d07a52`) on `--ink-950` | 5.87:1  | accent text on dark                       |
| `--ink-400` on `--sand-50`             | 3.41:1  | **faint** — large text or decoration only |

Never use `--text-faint` for body copy: 3.41:1 fails AA at normal text sizes.

## Surfaces and section rhythm

- Page background: `--sand-50`.
- Alternate sections: `--bg-alt` (`--sand-100`) via `.section--alt`.
- Closing contact block and footer: dark ink via `data-theme="dark"` /
  `.section--dark`.
- Cards: `--cream` with `--shadow-card` and a hairline border.
- Section rhythm: `--section-y` (`clamp(4.5rem, 9vw, 8.5rem)`) block padding;
  `.section--tight` for the ticker and similar bands.
- Content is capped by `.container` (`--container` 84rem) with
  `--gutter` horizontal padding.

## Typography

The type system has its own document: [typography.md](typography.md). In
summary: Manrope for display and body, Caveat for handwritten accents, Cormorant
Garamond italic for editorial quotes; fluid clamp-based sizes; uppercase tracked
labels; sentence-case body copy.

## Shape and elevation

| Token             | Value                                   | Use                                 |
| ----------------- | --------------------------------------- | ----------------------------------- |
| `--radius-xs`     | `0.5rem`                                | chips, small controls, menu options |
| `--radius-sm`     | `0.85rem`                               | popovers, small cards               |
| `--radius-card`   | `1.4rem`                                | content cards, images               |
| `--radius-lg`     | `2rem`                                  | large editorial frames              |
| `--radius-pill`   | `999px`                                 | buttons, labels, chips              |
| `--shadow-soft`   | `0 30px 70px -38px rgb(57 36 22 / 45%)` | floating hero/photo frames          |
| `--shadow-card`   | `0 18px 44px -30px rgb(57 36 22 / 38%)` | cards                               |
| `--shadow-header` | `0 18px 40px -30px rgb(57 36 22 / 60%)` | header once scrolled                |

Shadows are warm and soft, never grey or hard. Borders are 1 px hairlines;
decorative rings (`.ring-cta::after`) use inset hairlines instead of shadows.

## Motion

| Token           | Value                               | Use                              |
| --------------- | ----------------------------------- | -------------------------------- |
| `--ease-out`    | `cubic-bezier(0.22, 0.61, 0.36, 1)` | entrances, hover lifts           |
| `--ease-in-out` | `cubic-bezier(0.65, 0.05, 0.36, 1)` | loops, marquee                   |
| `--dur-fast`    | `0.22s`                             | hover, colour, small transitions |
| `--dur`         | `0.42s`                             | theme/section surface changes    |
| `--dur-slow`    | `0.9s`                              | scroll reveals                   |

Patterns:

- **Reveals.** `Reveal` wraps content and the `RevealObserver` marks
  `[data-reveal]` visible when it enters the viewport; CSS transitions opacity
  and a 1.75rem translate. Without JavaScript the content is fully visible
  because hiding is scoped to `.js` on `<html>`. Stagger uses a small per-item
  delay passed as a prop.
- **Ticker.** Infinite CSS marquee on the dark band with a duplicated,
  `aria-hidden` track.
- **Hover.** Buttons lift 1 px and swap to the accent; arrow icons translate
  diagonally; the circular CTA fills terracotta.
- **Reduced motion.** `@media (prefers-reduced-motion: reduce)` collapses all
  animation/transition durations to ~0, disables `scroll-behavior: smooth` and
  the observer marks everything visible.

## Component primitives

Global classes (from `src/styles/components.css`) and their roles:

| Primitive                                                                  | Role                                            |
| -------------------------------------------------------------------------- | ----------------------------------------------- |
| `.label`, `.label--light`, `.section-label`                                | uppercase tracked eyebrow with an accent rule   |
| `.script`                                                                  | Caveat handwritten accent                       |
| `.serif`                                                                   | Cormorant Garamond italic quote                 |
| `.ghost-word`                                                              | oversized outlined word behind the hero         |
| `.btn` + `--primary/--accent/--outline/--light/--ghost-light/--sm/--block` | pill buttons                                    |
| `.link-arrow`                                                              | text link with a moving arrow                   |
| `.ring-cta`                                                                | circular booking CTA with a double hairline     |
| `.chip` / `.chip--active`                                                  | gallery filter chips                            |
| `.stars`                                                                   | five-star rating in accent colour               |
| `.rule`                                                                    | 1 px hairline separator                         |
| `.logo` / `.logo__word` / `.logo__tagline`                                 | wordmark + "beauty salon" tagline               |
| `.locale-switcher*`                                                        | language popover (light and dark variants)      |
| `.section-heading*`                                                        | label + display title + lead                    |
| `.reveal`                                                                  | scroll-reveal wrapper (progressive enhancement) |

React primitives in `src/components/ui/` wrap these classes: `Button`,
`SectionHeading`, `Reveal`, `LocaleSwitcher`, `Logo`, `Stars`, `Icons`.

## Imagery

- Source: the salon's own work photography, twelve curated in the portfolio,
  three reused editorially (hero portrait, About collage). No stock, no
  Instagram scraping.
- Treatment: rounded frames, warm overlay/gradient where the photo meets the
  surface, no hard filters, no fake grain on top of faces.
- Aspect ratios vary by source (portrait 3:4, square 1:1); the portfolio uses a
  varied-span grid instead of forcing a crop.
- `next/image` handles AVIF/WebP, responsive `srcset` and lazy loading; the hero
  is the only `priority` image.
- Decorative overlays are `aria-hidden`; meaningful photos always carry
  localized alt text.

## Dark sections

- `data-theme="dark"` flips `--bg`, `--surface`, `--text`, `--text-muted`,
  `--border` and the accent to `#d07a52`.
- The contact block and footer are the only dark areas; the ticker is a short
  dark band. Everything else is sand/cream.
- Buttons inside dark areas use `--light` or `--ghost-light` variants; the
  locale switcher uses its `light` variant.

## Do / Don't

Do:

- Use tokens for every colour, size, radius, shadow and duration.
- Keep one accent per view; let whitespace do the work.
- Keep labels uppercase and tracked, body copy sentence case.
- Use real photography with honest captions and alt text.
- Test every section at 360 px and 1440 px.

Don't:

- Add a second hue or a gradient that introduces a new colour.
- Use stock images or invent master portraits.
- Hardcode font sizes, spacing values or shadow colours in a component.
- Animate anything that is not a reveal, a marquee or a hover state.
- Put body copy in Caveat or Cormorant; those are accents only.

## Known limitations

- `--text-faint` / `--ink-400` measures 3.41:1 on `--sand-50` and 3.6:1 on the
  cream card surface — below WCAG AA for normal text. It must not be used for
  readable text; a previous use in the About stats card failed AA (defect D2)
  and was fixed after QA with `--text-muted` (6.27:1 on cream).
- The reference uses a romantic display serif; the implementation substitutes
  Manrope with handwritten accents to keep the site unisex and legible.
- The palette has no "disabled" grey by design; disabled/inactive states must be
  expressed with opacity, weight or line style and still meet the contrast and
  state-communication rules.
- Cormorant Garamond is shipped only in italic; roman serif text is not part of
  the design.
