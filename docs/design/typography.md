# Typography

Status: implemented (v2 — Manrope + Cormorant Garamond + Caveat)
Owner: designer / Lead
Related: [visual language](visual-language.md) | [v2 redesign brief](redesign-v2.md) |
[ADR 0008](../decisions/0008-v2-photography-led-redesign.md) |
[tokens](../../src/styles/tokens.css)

The v2 type system has three voices, each with one job:

1. **Manrope** — the editorial display and UI voice: oversized headlines, leads,
   body copy, navigation, buttons, labels, kickers.
2. **Cormorant Garamond** — the magazine voice: serif statements, quote passages,
   large numbers (rating, stats) in normal and italic.
3. **Caveat** — the human hand: short handwritten accents (`с любовью`,
   `наши услуги`, `5 лет вместе`).

No fourth family is introduced. Icons are inline SVG, not fonts.

## Families

| Role                | Family                 | Style                                | Loading                                                                                               | Usage                                                  |
| ------------------- | ---------------------- | ------------------------------------ | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| Display + UI + body | **Manrope**            | variable 300–800                     | `next/font/google`, `subsets: ['latin','cyrillic']`, `display: swap`, CSS variable `--font-manrope`   | headlines, body, navigation, buttons, kickers, labels  |
| Magazine serif      | **Cormorant Garamond** | weights 400/500/600, normal + italic | `next/font/google`, `subsets: ['latin','cyrillic']`, `display: swap`, CSS variable `--font-cormorant` | statements, quotes, big numbers, promotion card titles |
| Script accent       | **Caveat**             | variable 400–700                     | `next/font/google`, `subsets: ['latin','cyrillic']`, `display: swap`, CSS variable `--font-caveat`    | one-to-three-word handwritten accents (`.script`)      |

Fallbacks: `system-ui, sans-serif` (Manrope), `Georgia, serif` (Cormorant),
`cursive` (Caveat). `display: swap` keeps text readable before the webfonts
arrive; all three are self-hosted by `next/font` at build time — there are no
runtime font requests (the v1 vendored `public/fonts/` WOFF2 files were removed).

### Licences

All three families are licensed under the **SIL Open Font License, Version
1.1**: [Manrope](https://fonts.google.com/specimen/Manrope),
[Caveat](https://fonts.google.com/specimen/Caveat) and
[Cormorant Garamond](https://github.com/CatharsisFonts/Cormorant). OFL notices
travel with any redistributed files; attribution is not required in the UI.

## Type scale

All sizes are fluid clamps in [`tokens.css`](../../src/styles/tokens.css);
components use the tokens, never raw `rem`/`px` values.

| Token            | Value                             | Typical use                         |
| ---------------- | --------------------------------- | ----------------------------------- |
| `--fs-hero`      | `clamp(3.2rem, 8.6vw, 7.6rem)`    | hero `h1`                           |
| `--fs-display`   | `clamp(2.5rem, 5.6vw, 5rem)`      | large display statements            |
| `--fs-statement` | `clamp(2rem, 4.3vw, 3.9rem)`      | serif statements (About, Interlude) |
| `--fs-h2`        | `clamp(1.9rem, 3.4vw, 3.1rem)`    | numbered section titles             |
| `--fs-h3`        | `clamp(1.2rem, 1.7vw, 1.6rem)`    | card titles, contact facts          |
| `--fs-lead`      | `clamp(1.05rem, 1.35vw, 1.28rem)` | section leads                       |
| `--fs-body`      | `clamp(0.98rem, 1.05vw, 1.06rem)` | body copy                           |
| `--fs-small`     | `clamp(0.83rem, 0.9vw, 0.9rem)`   | captions, meta, footer              |
| `--fs-label`     | `clamp(0.66rem, 0.72vw, 0.74rem)` | uppercase tracked labels / kickers  |
| `--fs-mono`      | `clamp(0.7rem, 0.78vw, 0.8rem)`   | instrument-like metadata            |

At the default 16 px root: hero up to ~122 px, numbered titles up to ~80 px,
statements up to ~62 px, body ~16–17 px.

## Setting rules

### Headlines and section titles

- Manrope 500, `line-height: 1.02`, letter-spacing `-0.022em`, `text-wrap: balance`.
- Section headings are `h2` rendered by `SectionHeading` as
  `.section-head__title`; the numbered kicker (`01` + label) sits above.
- Titles may contain one serif-italic rose word: `<em>` inside the heading is
  styled `.section-head__title em` (Cormorant, italic, `--accent`). Sections
  generate this accent from the localized title (last word) so translators keep
  control of the phrase.
- The hero `h1` is two lines: Manrope line 1 + `accent` word + `line2`; the
  accent word is `<em>` in Cormorant italic rosewood.
- Headings are sentence-case fragments without trailing full stops.

### Cormorant statements and quotes

- `--font-serif`, normal and italic, 400–600; `.statement` uses
  `--fs-statement`, line-height ~1.1–1.3, `text-wrap: balance`.
- Used for the About statement/quote, the Interlude statement, big review
  quotes, rating/stat numbers and the promotion card titles (`.serif-italic`).
- Never use Cormorant for long body copy or UI labels.

### Caveat script accents

- `--font-script`, `--accent`, `line-height: 0.9`, `white-space: nowrap`.
- One to three words only: `с любовью` (hero), `наши услуги` (services),
  `5 лет вместе` (interlude), `Reforma` (contact). Decorative where it repeats a
  real label; otherwise it is the label.

### Body, leads, labels

- Manrope 400, `line-height: 1.6`, letter-spacing `0.004em`; paragraph
  `text-wrap: pretty`.
- Leads: `--fs-lead`, muted colour, max ~38 rem measure.
- Kickers and labels: Manrope 600, uppercase, letter-spacing ~0.16–0.19em, short
  fragments without punctuation; the kicker shows a chapter number in
  `--fs-label` mono-ish style followed by the label.
- Metadata/stat labels use `.stat-label` (uppercase, tracked, muted).

### Numbers and currency

- Prices print as `от 130 BYN`, `130 BYN` or «Бесплатно»; ratings as `5,0`
  (ru/be) / `5.0` (en); large signature numbers use Cormorant.
- The count-up `StatCounter` renders the final value on the server and animates
  in the browser. Known v2 defect: it formats with a hardcoded `ru-RU` locale, so
  the EN page shows `1 918` / `5,0` instead of `1,918` / `5.0` (D1 in the v2 QA
  report).
- Times use the 24-hour clock with an en dash (`10:00–19:00`); dates are
  month + year per locale (`октябрь 2026 г.`, `кастрычнік 2026`, `October 2026`).

## Locale coverage

- Russian and Belarusian use the `cyrillic` subsets of all three families;
  Belarusian needs `ў`, `і`, `ё` (inside the covered Cyrillic ranges) and the
  typographic apostrophe `’`.
- English uses the `latin` subsets; Cormorant and Manrope cover the Latin
  punctuation needed for curly quotes and dashes.
- Typographic punctuation: «ёлочки» in ru/be, curly “double” quotes in en,
  typographic apostrophe `’`, spaced em dash, en dash for ranges.
- Transliterations: proper names use Belarusian forms on `/be` and Latin
  transliteration on `/en` (including review authors) — see the content locales.

## Loading and performance

- `next/font/google` downloads all three families at build time and serves them
  from the site's own origin; no Google Fonts request happens at runtime.
- Font variables are attached to `<html>` in `src/app/[locale]/layout.tsx`
  (`--font-manrope`, `--font-caveat`, `--font-cormorant`), so components use
  `var(--font-*)` without importing fonts again.
- The layout preloads the font files emitted for the top-of-fold text; fonts use
  `display: swap`, so first paint is never blocked.
- No additional weights beyond the ones declared (Manrope/Caveat variable;
  Cormorant 400/500/600 normal + italic).

## Do / Don't

Do:

- Use the tokens; add a token rather than a magic size when the scale grows.
- Keep one serif-italic accent word per heading, generated from the copy.
- Use `--accent` for accent words and script; keep the rest ink/sand.
- Check the longest EN/BE heading and the hero at 360 px.
- Keep headings 1–3 lines; adjust copy rather than tracking.

Don't:

- Use Cormorant or Caveat for running text or controls.
- Add font families/weights without an ADR and a licence check.
- Letter-space body copy (Manrope is already open).
- Substitution with `е` instead of `ё` in ru/be, or straight quotes/apostrophes.
- Put a second accent colour inside a heading.

## Known limitations

- The hero `h1` accent word needs an explicit accessible name: the accent `<em>`
  can swallow the following space in the accessibility tree, so the component
  sets an `aria-label` joining `titleLine1`, `titleAccent` and `titleLine2`
  (fixed in commit `ddbe330`; keep the three parts in sync when editing copy).
- `StatCounter` renders a server-formatted string and animates to it, so ICU
  differences between Node and the browser never cause a hydration mismatch
  (fixed in `ebaaa0c`; before that the `be` page logged React #418). Keep the
  server-side `formatStatValue` as the source of the final printed number.
- No italic Cyrillic display variants beyond Cormorant's italics; long italic
  Cyrillic statements are limited to one-page quotes by design.
