# Typography

Status: implemented
Owner: designer / Lead
Related: [visual language](visual-language.md) | [design brief](brief.md) |
[tokens](../../src/styles/tokens.css) | [fonts](../../src/styles/fonts.css)

The type system has three voices, each with one job:

1. **Manrope** — the editorial voice: oversized headings, leads, body copy,
   navigation, buttons and labels.
2. **Caveat** — the human hand: short handwritten accents (`reforma`,
   «наши услуги», «с любовью» style labels).
3. **Cormorant Garamond italic** — the quote voice: the About section quote and
   other editorial pull-quotes.

No fourth family is introduced. Icons are SVG, not fonts.

## Families

| Role            | Family                 | Style                     | Loading                                                                                               | Usage                                                            |
| --------------- | ---------------------- | ------------------------- | ----------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Display + body  | **Manrope**            | variable, weights 300–800 | `next/font/google`, `subsets: ['latin','cyrillic']`, `display: swap`, CSS variable `--font-manrope`   | headings, leads, body, navigation, buttons, labels, form-free UI |
| Script accent   | **Caveat**             | variable, weights 400–700 | `next/font/google`, `subsets: ['latin','cyrillic']`, `display: swap`, CSS variable `--font-caveat`    | handwritten words near headings and hero (`.script`)             |
| Editorial quote | **Cormorant Garamond** | italic, weights 400–600   | vendored WOFF2 (`public/fonts/`), two `@font-face` declarations with `unicode-range`, `display: swap` | `.serif` quotes and italic editorial fragments                   |

Fallbacks: `system-ui, sans-serif` for Manrope, `cursive` for Caveat,
`Georgia, serif` for Cormorant Garamond. The fallback metrics are close enough
to avoid large layout shifts; `display: swap` means text is always readable
before the webfont arrives.

### Licences

All three families are licensed under the **SIL Open Font License, Version
1.1**:

| Family             | Upstream                                                                | Notes                                                            |
| ------------------ | ----------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Manrope            | [Google Fonts — Manrope](https://fonts.google.com/specimen/Manrope)     | self-hosted by `next/font` at build time                         |
| Caveat             | [Google Fonts — Caveat](https://fonts.google.com/specimen/Caveat)       | self-hosted by `next/font` at build time                         |
| Cormorant Garamond | [CatharsisFonts/Cormorant](https://github.com/CatharsisFonts/Cormorant) | italic subsets vendored in `public/fonts/`, served from the site |

OFL notices must travel with any redistributed font files. Re-subsetting a
font means following the OFL (including reserved-name rules). Attribution is
not required in the UI.

## Type scale

All sizes are fluid clamps defined in
[`tokens.css`](../../src/styles/tokens.css); components must use the tokens, not
raw `rem`/`px` values.

| Token          | Value                             | Typical use                              |
| -------------- | --------------------------------- | ---------------------------------------- |
| `--fs-hero`    | `clamp(2.9rem, 8vw, 6.9rem)`      | hero `h1`                                |
| `--fs-display` | `clamp(2.3rem, 5.2vw, 4.5rem)`    | section titles (`h2` via SectionHeading) |
| `--fs-h2`      | `clamp(1.85rem, 3.4vw, 3rem)`     | secondary headings                       |
| `--fs-h3`      | `clamp(1.2rem, 1.7vw, 1.55rem)`   | card titles (master names, etc.)         |
| `--fs-lead`    | `clamp(1.02rem, 1.3vw, 1.22rem)`  | section leads and intro paragraphs       |
| `--fs-body`    | `clamp(0.98rem, 1.05vw, 1.06rem)` | body copy                                |
| `--fs-small`   | `clamp(0.83rem, 0.9vw, 0.9rem)`   | secondary text, captions, footer         |
| `--fs-label`   | `clamp(0.66rem, 0.72vw, 0.74rem)` | uppercase tracked labels                 |

At the default 16 px root: body ~15.7–17 px, lead ~16.3–19.5 px, section title
up to 72 px, hero up to 110 px. Hero and display sizes are intentionally
oversized; the layout is tested at 360 px so long translated lines wrap instead
of clipping.

## Setting rules

### Headings

- `font-family: var(--font-display)` (Manrope), `font-weight: 500`.
- `line-height: 1.02` for `h1`–`h6`; letter-spacing `-0.022em` (tighter on
  hero/display through the component styles).
- `text-wrap: balance` so short headings do not leave orphan words.
- Headings are sentence-case sentences or fragments; no trailing full stop.
- The hero title is split into two lines from `hero.titleLine1` /
  `hero.titleLine2`; a handwritten Caveat accent may sit alongside, never inside
  the `h1` text.

### Body and leads

- Manrope 400, `line-height: 1.6`, letter-spacing `0.004em`.
- Body copy is sentence case, full sentences with full stops.
- Leads are larger, softer (`--text-muted`), max ~38rem measure.
- `text-wrap: pretty` avoids orphan words in paragraphs.

### Labels and eyebrows

- Manrope 600, `--fs-label`, uppercase, letter-spacing `0.16em`,
  `line-height: 1`.
- A short terracotta rule `1.4rem × 1px` precedes the label (`.label::before`);
  `.label--plain` removes it; `.label--light` is for dark surfaces.
- Labels are short fragments without punctuation.

### Script accents

- Caveat 500, `--accent` (or a light accent on dark), `line-height: 0.9`,
  `white-space: nowrap`.
- Used for 1–3 words only (e.g. «reforma», «наши услуги»); never for body copy,
  never for the only label of a control.

### Editorial quotes

- Cormorant Garamond italic 500, `--fs-lead`-to-`--fs-h3` sizes, tighter
  tracking `-0.01em`.
- Used for the About quote; quotation marks are part of the copy in the
  catalogue.

### Numbers and prices

- Use Manrope tabular-ish numerals at label/body sizes; prices print as
  `от 130 BYN` / `130 BYN` / «Бесплатно».
- Prices and durations keep the localized spacing rules (space thousands
  separator in ru/be, comma in en if ever needed; current catalogue has no
  thousands).
- Times use the 24-hour clock with an en dash: `10:00–19:00`.

## Locale coverage

- **Russian and Belarusian** rely on the `cyrillic` subsets of Manrope and
  Caveat. Belarusian needs `ў` (U+045E), `і` (U+0456) and `ё` (U+0451) — all
  inside the covered Cyrillic ranges. The Cormorant Garamond italic Cyrillic
  subset declares `U+0400–045F` and therefore covers the same letters.
- **English** uses the `latin` subsets; the Cormorant Latin subset also includes
  general punctuation (`U+2000–206F`) for curly quotes and dashes.
- Typographic punctuation: «ёлочки» in ru/be, curly “double” quotes in en,
  typographic apostrophe `’`, spaced em dash, en dash for ranges.
- Belarusian must render `ў`, `і`, `ё`; this is checked in the QA screenshot
  pass and in the i18n catalogue review.

## Loading and performance

- `next/font/google` downloads Manrope and Caveat at build time and serves them
  from the site's own origin; the runtime never calls Google Fonts.
- Both font variables are attached to `<html>` in the locale layout, so every
  component can use `var(--font-display)` / `var(--font-body)` /
  `var(--font-script)` without importing fonts again.
- Cormorant Garamond is loaded via `@font-face` from `/fonts/**`, which is served
  with `Cache-Control: public, max-age=31536000, immutable` (see
  `next.config.ts`). Only the italic faces are shipped.
- `display: swap` everywhere: text is visible immediately in the fallback and
  swaps in without blocking rendering.
- Only the two italic Cormorant subsets (Cyrillic, Latin) are downloaded; no
  roman face, no extra weights.

## Do / Don't

Do:

- Use the tokens; if a size is missing, add a token rather than a magic number.
- Keep labels uppercase and body sentence case.
- Keep headings to 1–3 lines; if a translated heading runs long, adjust the
  copy, not the tracking.
- Put the script accent next to a heading, not inside the `h1` text node.
- Check the longest Belarusian/English heading at 360 px.

Don't:

- Use Cormorant or Caveat for running text.
- Add new font weights or families without an ADR and a licence check.
- Letter-space body copy (Manrope is already open).
- Use straight quotes, `е` instead of `ё` in Russian/Belarusian, or a Latin
  apostrophe in a Belarusian word.
- Turn the label rule into a thick bar or a second accent colour.

## Known limitations

- The reference design pairs the editorial headline with a display serif; the
  implementation uses Manrope for a unisex, legible result and reserves a serif
  (Cormorant italic) for quotes only.
- Manrope and Caveat are fetched from Google Fonts during the build; in a fully
  offline environment the build falls back to the system stacks (the variable is
  unavailable) and typography will look different in screenshots. Builds are
  expected to run with network access.
- The Cormorant Garamond italic file is only used for short quotes; no long
  italic passages are shipped on purpose.
