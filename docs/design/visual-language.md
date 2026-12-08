# Visual language

Status: implemented (v2 — rosewood photography)
Owner: designer / Lead
Related: [typography](typography.md) | [v2 redesign brief](redesign-v2.md) |
[ADR 0008](../decisions/0008-v2-photography-led-redesign.md) |
[ADR 0004](../decisions/0004-warm-sand-editorial-design-language.md) (superseded) |
[image credits](../content/image-credits.md) |
[tokens](../../src/styles/tokens.css) | [shared components](../../src/styles/components.css)

> A warm sand editorial magazine with the salon's real photography and a
> rosewood signature.

v2 replaces the v1 warm-sand page with a photography-led, magazine-like
experience. This document describes the system as implemented in
`src/styles/tokens.css`, `src/styles/base.css` and
`src/styles/components.css`; the Lead-owned brief lives in
[`redesign-v2.md`](redesign-v2.md).

## Principles

1. **Photography is the hero.** Real salon photography — client portraits, work,
   team, interior, brand mark — carries the page. It appears in arch crops,
   rounded editorial frames and overlapping collages with warm cream borders and
   deep, soft shadows. Stock atmosphere photographs are allowed only as
   atmosphere and are credited.
2. **One warm base plus one signature.** Sand, cream and warm near-black ink stay
   the base; the salon's real rosewood becomes the single accent. No second hue,
   no neon, no gradient that introduces a new colour.
3. **Editorial scale.** Oversized Manrope headlines, numbered kickers, serif
   italic accent words in rosewood (Cormorant Garamond), handwritten Caveat
   accents and wide-tracked labels. Whitespace and scale, not colour, create
   hierarchy.
4. **Magazine rhythm.** Numbered chapters 01–08, alternating warm panels and one
   dark closing chapter, hairline rules, full-bleed photography and generous
   section padding.
5. **Craft in details.** Circular stamps, glass booking card, marquee ribbon,
   thumbnail lightbox rail, scroll-progress rail, image zoom on interactive
   cards. Everything is restrained and fast.
6. **Honest imagery.** Never caption a stock photo as the salon team, a client or
   a master's work. Every image has localized alt text; every credit is recorded
   in [image credits](../content/image-credits.md).

## Palette

All colours live in [`tokens.css`](../../src/styles/tokens.css). The design is
built from warm neutrals plus the rosewood ramp.

| Group    | Token                                      | Value                 | Role                                                     |
| -------- | ------------------------------------------ | --------------------- | -------------------------------------------------------- |
| Sand     | `--sand-50`                                | `#faf4ec`             | page background                                          |
|          | `--sand-100`                               | `#f5ece0`             | alternate section surface                                |
|          | `--sand-200` / `--sand-300` / `--sand-400` | warm steps            | nested surfaces and borders                              |
| Cream    | `--cream`                                  | `#fffcf7`             | cards, cream sections                                    |
|          | `--cream-warm`                             | `#fdf7ef`             | warm card variation                                      |
| Ink      | `--ink-950`                                | `#161110`             | primary text, dark chapters                              |
|          | `--ink-900` … `--ink-700`                  | warm steps            | dark surfaces                                            |
|          | `--ink-500`                                | `#6d5c50`             | muted body text on light                                 |
|          | `--ink-400`                                | `#94827a`             | faint metadata (large/decoration only — 3.58:1 on cream) |
|          | `--ink-300`                                | `#b9a99e`             | muted text on dark                                       |
| Rosewood | `--rose-950` … `--rose-50`                 | `#3e0e16` … `#faf0f0` | signature ramp                                           |
|          | `--rose-600`                               | `#8e2f3c`             | **the accent**: script, italic words, hovers, stamps     |
| Clay     | `--clay`                                   | `#a2503a`             | reserved warm secondary (not used as a surface)          |

Semantic tokens: `--bg`, `--bg-alt`, `--surface`, `--text`, `--text-muted`,
`--text-faint`, `--border` (`rgb(22 17 16 / 11%)`), `--border-strong`,
`--border-rose` (`rgb(124 36 49 / 22%)`), plus `--accent` =
`var(--rose-600)`, `--accent-deep`, `--accent-soft`, `--accent-wash`.

### Dark scope

Dark chapters (`data-theme="dark"` on the section / footer) flip the same
variables: `--bg: --ink-950`, `--surface: --ink-900`, `--text: --sand-50`,
`--text-muted: --ink-300`, borders become sand-alpha, and the accent brightens to
`#d99aa2` for contrast. The Contact chapter, the Instagram aura and the Footer
are the only dark areas. The footer ends with a quiet credit line — the Digital
Belarus project, the author and the GitHub source — linked in the same
understated underline language as the rest of the dark chapter.

### Contrast (WCAG 2.2 AA)

| Pair                                 | Ratio   | Usage                             |
| ------------------------------------ | ------- | --------------------------------- |
| `--ink-950` on `--sand-50`           | 17.13:1 | primary text on sand              |
| `--ink-950` on `--sand-100`          | 16.01:1 | primary text on alt panels        |
| `--ink-500` on `--sand-50`           | 5.83:1  | muted body text                   |
| `--ink-500` on `--cream`             | 6.22:1  | muted text on cards               |
| `--rose-600` on `--sand-50`          | 7.33:1  | accent/italic words on light      |
| `--rose-600` on `--cream`            | 7.83:1  | accent text on cards              |
| `--cream` on `--rose-600`            | 7.83:1  | rose button text                  |
| `--cream` on `--rose-950`            | 16.04:1 | text on the rose promotion card   |
| `--sand-50` on `--ink-950`           | 17.13:1 | text on dark chapters             |
| `--ink-300` on `--ink-950`           | 8.23:1  | muted text on dark                |
| dark accent `#d99aa2` on `--ink-950` | 8.11:1  | accent text on dark               |
| `--ink-400` on `--cream`             | 3.58:1  | **faint** — large/decoration only |

Text placed directly over photography (gallery captions/categories, Instagram
date badges) is not covered by this table, so it carries its own legibility
scrim: the gallery tint reaches 88% at the caption line and the Instagram veil
82%, with cream text and a soft text-shadow (D6, fixed in `1ca1630`).

## Surfaces and rhythm

- Page background `--sand-50`; alternate panels via `.section--sand`
  (`--sand-100`) and `.section--cream` (`--cream`); exactly one dark chapter
  (`--dark` / `.section--dark`) for Contact + Footer.
- Section rhythm `--section-y: clamp(5rem, 10vw, 10rem)`; container
  `--container: 86rem` with `--gutter: clamp(1.15rem, 4vw, 3.75rem)`.
- Cards: `.card-soft` on cream; `.glass-card` only over photography (booking
  card); no heavy borders. Hairline `.rule` / `.rule-rose` separators.
- Photography frames: `.image-frame` (rounded), `.image-frame--arch`,
  `.image-frame--round`, `.image-frame--cream`; `.image-zoom` on interactive
  cards; `.image-tint` (dark fade) and `.image-rose-tint` (rose tint overlay).

## Typography

The type system has its own document: [typography.md](typography.md). Summary:
Manrope for UI/body/headlines, Cormorant Garamond (normal + italic) for
statements, numbers and quotes, Caveat for handwritten accents. New v2 scale:
`--fs-hero` up to 7.6rem, `--fs-display` up to 5rem, `--fs-statement` up to
3.9rem, plus `--fs-mono` for instrument-like metadata.

## Shape and elevation

| Token             | Value                                    | Use                           |
| ----------------- | ---------------------------------------- | ----------------------------- |
| `--radius-xs`     | `0.5rem`                                 | chips, small controls         |
| `--radius-sm`     | `0.85rem`                                | small cards, media            |
| `--radius-card`   | `1.4rem`                                 | cards, media frames           |
| `--radius-lg`     | `2rem`                                   | large images, collage figures |
| `--radius-xl`     | `2.6rem`                                 | oversized editorial frames    |
| `--radius-pill`   | `999px`                                  | buttons, chips, booking pill  |
| `--shadow-soft`   | `0 34px 80px -40px rgb(57 28 20 / 42%)`  | floating panels               |
| `--shadow-card`   | `0 20px 50px -32px rgb(57 28 20 / 38%)`  | cards                         |
| `--shadow-header` | `0 18px 40px -30px rgb(57 28 20 / 60%)`  | header once scrolled          |
| `--shadow-photo`  | `0 50px 110px -48px rgb(62 14 22 / 55%)` | large photography / collage   |

Shadows are warm and deep, never grey. Borders are 1px hairlines; the stamp and
the social/booking chips use ring borders.

## Motion

| Token                                 | Value                               | Use                              |
| ------------------------------------- | ----------------------------------- | -------------------------------- |
| `--ease-out`                          | `cubic-bezier(0.22, 0.61, 0.36, 1)` | entrances, hover lifts           |
| `--ease-in-out`                       | `cubic-bezier(0.65, 0.05, 0.36, 1)` | loops, marquee                   |
| `--ease-luxe`                         | `cubic-bezier(0.16, 1, 0.3, 1)`     | mask-reveal wipe                 |
| `--dur-fast` / `--dur` / `--dur-slow` | `0.22s` / `0.42s` / `0.9s`          | micro-interactions, theme, media |

Patterns:

- **Reveals.** `Reveal` (fade/translate) and `MaskReveal` (clip-path wipe) are
  marked visible by the `RevealObserver`; hiding is scoped to `.js`, so the page
  is complete without JavaScript. `prefers-reduced-motion` reveals everything
  immediately.
- **Parallax.** `ParallaxMedia` translates the inner picture ±`strength` px based
  on viewport progress (scale 1.08) in a rAF loop; disabled under reduced
  motion.
- **Count-up.** `StatCounter` animates from 0 to the final value once when it
  enters the viewport; the server renders the final value, reduced motion skips
  the animation.
- **Marquee.** `Marquee` duplicates the track for an infinite loop (second copy
  `aria-hidden`); stops under reduced motion.
- **Sticky booking + scroll progress.** A floating pill appears past the hero
  (hidden over the Contact block / when it would cover another CTA) and a thin
  rose rail tracks reading progress; both are CSS/client-driven and invisible to
  assistive tech except the labelled pill link.
- **Motion budget.** No bounces, no spins, no auto-playing video. Every effect is
  decoration on top of a fully readable static page.

## Component primitives

Global classes from [`components.css`](../../src/styles/components.css):

| Primitive                                                                                            | Role                                                   |
| ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| `.kicker` / `.kicker__index`                                                                         | numbered chapter kicker (`01` + label)                 |
| `.label` / `.label--light` / `.section-label`                                                        | uppercase tracked eyebrow with accent rule             |
| `.section-head` (+ `__top`, `__title`, `__lead`, `__aside`)                                          | editorial section heading, serif-italic `<em>` accents |
| `.script`                                                                                            | Caveat handwritten accent                              |
| `.serif` / `.serif-italic` / `.statement`                                                            | Cormorant Garamond statements and quotes               |
| `.display-xl` / `.display-lg` / `.lead-lg`                                                           | oversized display helpers                              |
| `.ghost-word`                                                                                        | oversized outlined word behind a section               |
| `.btn` + `--primary/--rose/--ghost-rose/--on-dark/--light/--ghost-light/--outline/--sm/--lg/--block` | pill buttons                                           |
| `.link-underline` / `.link-arrow`                                                                    | underline text links / arrow links                     |
| `.image-frame` (+ `--arch/--round/--cream`), `.image-tint`, `.image-rose-tint`, `.image-zoom`        | photography treatment                                  |
| `.stamp` / `.stamp--dark`                                                                            | circular anniversary stamp                             |
| `.glass-card`                                                                                        | frosted booking card over photography                  |
| `.card-soft` / `.card-soft--flat`                                                                    | soft editorial cards                                   |
| `.marquee` (+ track/item/dot)                                                                        | ribbon marquee                                         |
| `.sticky-book` / `.scroll-progress`                                                                  | viewport behaviour                                     |
| `.stars`, `.chip`, `.logo`, `.locale-switcher`, `.rule` / `.rule-rose`, `.stat-label`                | shared bits                                            |

React primitives in `src/components/ui/`: `Button`, `SectionHeading`,
`Reveal`/`MaskReveal`, `ParallaxMedia`, `Marquee`, `StatCounter`,
`StickyBooking`, `ScrollProgress`, `LocaleSwitcher`, `Logo`, `Stars`, `Icons`,
`RevealObserver`.

## Imagery

- Sources: the salon's Instagram `@reforma_salon` (captured 2026-11-28) and the
  DIKIDI work gallery, plus licensed Unsplash atmosphere photos — see
  [image credits](../content/image-credits.md).
- 41 assets in `public/images/v2/` (hero 2, about 3, services 6, editorial 1,
  gallery 16, instagram 10, promo 1, brand 1, contact 1). They are rendered
  through `next/image` with real dimensions, `sizes` and lazy loading below the
  fold; the hero image is `priority`. The unused atmosphere exports were pruned
  in commit `1ca1630`; asset sanity is 41 files / 41 refs / 0 missing / 0
  unused.
- Treatments: arch crops for portraits, rounded editorial frames, warm cream
  borders, deep warm shadows, overlapping collage layers, rose-tinted overlays on
  master cards, zoom on hover/focus for interactive cards.
- Every meaningful image has localized alt text; captions are editorial and
  credited where required. Master cards pair a real work image with the master's
  name — never a stock portrait claimed to be that person.

## Do / Don't

Do:

- Use tokens for every colour, size, radius, shadow and duration.
- Keep rosewood for accents, script and italic words; let sand/cream dominate.
- Use real salon photography; keep the second-hand stock set for atmosphere only.
- Keep kickers numbered, titles huge, whitespace generous.
- Test every chapter at 360 px and 1440 px and with reduced motion.

Don't:

- Add a second accent hue, coloured shadows or neon.
- Present a stock photo as the team, a client or a master's work.
- Hardcode font sizes, spacing or shadow colours in a component.
- Animate anything beyond reveals, parallax, count-ups, marquees and small hovers.
- Put body copy in Caveat or Cormorant — they are accents and statements only.

## Known limitations

- `--text-faint` / `--ink-400` measures 3.58:1 on cream — below AA for normal
  text; use it only for large or decorative metadata.
- Captions over photography rely on their dedicated scrims (gallery 88% bottom,
  Instagram 82%); keep those values when changing overlay text colours.
- Some atmosphere photographs remain in the specialist service photography and
  the Interlude; the QA report documents where stock must not be presented as
  salon work.
- The reference’s display serif is used only for statements/quotes; Manrope
  remains the display face for headlines by design (unisex, legible).
