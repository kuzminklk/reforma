# Reforma — design and implementation brief (v1, historical)

> This is the original v1 brief, kept as a record. The current direction is
> [`redesign-v2.md`](redesign-v2.md) — photography-led, rosewood signature,
> Instagram material and the new sections.

Working brief for the Agent Team building the «Reforma» beauty salon website.
Code and documentation are in English; site content is in Russian, Belarusian
and English. The salon is real: «Reforma», ул. Карла Маркса, 3, Волковыск,
Belarus — a full-service beauty salon (hair, colouring, nails, massage,
ENDOSPHERES).

## 1. Design direction

Reference: **Silke — Premium Hair Salon Website** (Behance/Contra by
RenderForge Digital). Screenshots are in [`docs/design/reference/`](reference/):
`slike-reference-00/02/03/04/07.jpg` — read them with the image viewer before
starting.

Language of the reference:

- Warm sand/cream surfaces (`#fbf6ef`, `#f6eee3`, `#efe3d3`), near-black ink
  (`#161110`), one terracotta accent (`#b1512f`).
- Quietly luxurious, editorial: oversized headlines, generous whitespace,
  asymmetric image/text compositions, small uppercase labels with wide
  tracking, thin rules.
- Handwritten script accents (terracotta) float over photography and around
  headings: `reforma`, `наши услуги`, `с любовью`.
- Rounded cards (1.4–2rem radius), pill buttons, circular appointment CTA,
  full-bleed photography with warm gradients.
- Dark section for the closing CTA/footer (the reference uses a near-black
  footer).
- Motion is restrained: fade/translate reveal on scroll, hover lifts, a slow
  marquee. Respect `prefers-reduced-motion`.

Adapt the reference to a unisex salon in a small Belarusian city: it should
feel premium but warm and human, not cold or corporate. Use real work photos
from `public/images/works/` — never stock imagery.

## 2. Design tokens and shared primitives

All tokens live in `src/styles/tokens.css` (read it first). Do not invent new
colors, radii or easings — use the CSS variables.

Global classes from `src/styles/base.css` and `src/styles/components.css`:

- Layout: `.container`, `.section`, `.section--alt`, `.section--dark`,
  `.section--tight`
- Type: `.label` (+`.label--light`), `.section-label`, `.script`, `.serif`,
  `.ghost-word`, `.section-heading` (+ `__title`, `__lead`)
- Actions: `.btn` + `.btn--primary`, `--accent`, `--outline`, `--light`,
  `--ghost-light`, `--sm`, `--block`; `.link-arrow`; `.ring-cta`
- Bits: `.stars`, `.rule`, `.chip` (+`.chip--active`), `.logo`, `.locale-switcher`

Dark sections: add `data-theme="dark"` on the `<section>` element so the tokens
flip (text becomes sand/cream, accent becomes a lighter terracotta). Always
combine it with `className="section section--dark"`.

Shared React components (`src/components/ui/`):

- `Button` — `href`, `variant`, `size`, `external`, `arrow`, `ariaLabel`.
  External links open in a new tab; hashes render a plain anchor.
- `SectionHeading` — `label`, `title`, `lead`, `align`, `light`, `id`.
- `Reveal` — scroll-reveal wrapper (add `data-reveal` marker is done by the
  component; keep default `delay` uses small 60–120 ms stagger).
- `LocaleSwitcher` — client popover, supports `light` variant.
- `Logo` — wordmark "Reforma" + "beauty salon" tagline, `light` variant.
- `Stars` — accessible 5-star rating.
- `Icons` — `ArrowUpRight`, `ArrowRight`, `ArrowDown`, `ChevronDown`, `Plus`,
  `Close`, `Menu`, `Star`, `Phone`, `MapPin`, `Clock`, `Instagram`, `Globe`,
  `Sparkle`. Add more only inside `Icons.tsx` and coordinate with the Lead.

Fonts (already configured in the locale layout): **Manrope** display/body,
**Caveat** script, **Cormorant Garamond italic** editorial quotes. Use
`var(--font-display)`, `var(--font-body)`, `var(--font-script)`,
`var(--font-serif)`.

## 3. Content and i18n API

Every section is a **server component** that resolves the active locale and the
translated data itself:

```tsx
import {getLocale, getTranslations} from 'next-intl/server';
import {getServiceCategories} from '@/content';

const locale = await getLocale(); // 'ru' | 'be' | 'en'
const t = await getTranslations('services'); // namespace from messages/ru.json
const categories = getServiceCategories(locale);
```

Content modules (`src/content/`):

- `salon.ts` — `salon` (phone, instagram, hours, stats), `getBookingUrl(locale)`,
  `getMasterBookingUrl(locale, path)`, `getAddressParts(locale)`, `mapUrl`.
- `services.ts` — 61 services in 5 categories, prices in BYN.
- `index.ts` — `getServiceCategories(locale)`, `getSpecialists(locale)`,
  `getReviews(locale)`, `getGallery(locale)`; seeds hold Russian source content,
  `src/content/locales/{be,en}.ts` provide translations.
- `specialists.ts` — 6 masters with rating, reviews count, booking deep links.
- `reviews.ts` — 8 real client reviews (DIKIDI / Google), dates as ISO strings.
- `gallery.ts` — 12 portfolio photos with widths/heights, categories, captions.
- `images.ts` — hero and about image references.
- `src/lib/format.ts` — `formatDuration`, `formatPriceValue`, `formatReviewDate`.
- `src/lib/site.ts` — `sectionIds` (anchor ids) and `navItems`.

**All interface copy comes from `messages/ru.json`** (the source catalogue).
Never hardcode Russian/English UI text in components; never edit the message
catalogues if you are not the translator teammate. The only acceptable literal
texts are proper nouns/brand names that already live in content modules.
Prices print as `<from> 130 BYN`, free services as «Бесплатно».

Anchors (`src/lib/site.ts`): `about`, `services`, `team`, `works`, `reviews`,
`contacts`.

## 4. Section specifications

### SiteHeader (designer)

Floating pill header over the hero, fixed to the top with a small inset
(`--header-offset`). Light sand bar with blur; on scroll it gains a soft
shadow. Desktop: logo, centre navigation (6 anchors), right side locale
switcher + phone link + primary «Записаться» CTA (external booking). A thin
top strip with phone + working hours (from `common.phone`, `common.hoursShort`)
may sit above the pill on desktop only.

Mobile: logo + locale switcher + menu button; the menu is a full-screen
overlay (client component) with the anchors, CTA, phone, hours, Instagram. Lock
body scroll while open, close on Escape/backdrop, return focus to the trigger.
Anchor links use plain `<a href="#...">`, smooth scrolling is already set
globally.

### Hero (designer)

`id="hero"`, full-viewport editorial composition (min-height ≈ `100svh`,
top padding for the header):

- Background: warm gradient sand; giant ghost word `reforma` behind the
  composition; subtle grain/soft radial glow is welcome.
- Left: label («Салон красоты · Волковыск»), H1 built from
  `hero.titleLine1` + `hero.titleLine2` (oversized, tight leading), lead,
  primary CTA to the DIKIDI booking and secondary «Смотреть услуги» anchor.
- Centre/right: hero portrait (`heroImage` from `content/images.ts`,
  `next/image` with `priority`, `sizes`) in a rounded frame, warm overlay;
  a circular `.ring-cta` booking badge overlapping the photo edge; script
  `hero.script` accent.
- Bottom: rating proof (5,0 · 179 оценок на DIKIDI) and a small scroll hint.
- Mobile: stacked, type-first; photo after the lead; no horizontal overflow.

### Ticker (designer)

Thin full-bleed marquee between hero and about: items from `ticker.items`
separated by a small terracotta sparkle/asterisk. Slow infinite CSS scroll,
duplicated track marked `aria-hidden`, pauses/static under reduced motion.
May sit on the ink background with sand text for contrast.

### About (designer)

`id="about"`, `section--alt`. Two-column editorial: left — label, title, lead,
body, a serif italic quote, three points with thin plus marks, link CTA; right
— primary portrait + smaller overlapping secondary photo (from `aboutImages`),
plus a floating stats card (`5,0` rating, 179 ratings, 61 services, 6 masters;
numbers from `salon.stats`, `services`/`specialists` lengths, labels from
`about.stats` / `common`). Mobile stacks with images below text.

### Services (builder)

`id="services"`. Header with label, title, lead and script accent
(`services.script`). A client component renders category tabs (5 categories,
`aria-selected`, keyboard arrow navigation) and the price list of the active
category: name — duration — price, whole row links to the DIKIDI booking in a
new tab. Show category lead above the list. Include the price note
(`services.note`) and booking CTA. Mobile: tabs scroll horizontally, rows stay
legible at 360 px.

### Specialists (builder)

`id="team"`. Introduction + 6 cards. No verified portrait photos exist for
individual masters, so design **typographic cards**: warm tinted surfaces, big
script initial/monogram, name, role, short bio, specialty chips, rating +
reviews count (`5,0` / `38 отзывов`, «Пока без отзывов» when zero) and an
external «Записаться к мастеру» link to that master's DIKIDI page. Vary card
tints so the grid feels editorial. Include the data-source note.

### Gallery (builder)

`id="works"`. Filter chips (all/hair/color/nails/barber/kids from
`gallery.filters`), masonry-style grid of 12 real photos with varied spans
(`next/image`, correct `sizes`). Clicking a photo opens an accessible lightbox
(native `<dialog>` or custom with role dialog): prev/next buttons, arrow keys,
Escape closes, counter `gallery.counter`, caption + category, body scroll lock,
focus restored. Include the consent note.

### Reviews (builder)

`id="reviews"`. Big rating summary (5,0; 179 оценок · 81 отзыв) + grid or
scroll-snap rail of review cards: stars, text, service chip, author, month and
year (`formatReviewDate`), source badge (DIKIDI/Google). External link to
DIKIDI reviews.

### Contact (builder)

`id="contacts"`, dark section (`data-theme="dark"`). Large closing CTA with
script accent; booking card with DIKIDI CTA + note; contact facts with icons:
address, hours (full week from `salon.hours`, day names from `common.days`,
closed day marked), phone (tel:), Instagram; «Открыть на карте» link
(`salon.mapUrl`). Mobile: single column, generous tap targets.

### SiteFooter (builder)

Dark footer continuing the contact section: logo + tagline, navigation
columns (anchors, service categories, contact details), light locale switcher,
Instagram/phone links, bottom bar with `footer.rights` (year interpolated),
`footer.credits`, back-to-top anchor.

## 5. Quality bar

- Responsive at 360, 390, 768, 1024, 1280, 1440, 1920 px; no horizontal scroll.
- Semantic landmarks (`header`, `main`, `section`, `footer`), one `h1`, ordered
  heading levels, `aria-labelledby` on sections, alt text for every image.
- Keyboard operable interactive elements, visible focus states, no keyboard
  traps, lightbox/menu close on Escape.
- `prefers-reduced-motion` respected (reveals, marquee, parallax).
- No layout shift: images with width/height, fonts swap.
- CSS Modules per component (`Component.module.css`), mobile-first media
  queries, container-relative sizing; no global styles outside `src/styles/`.
- `pnpm typecheck` and `pnpm lint` must pass for files you own.
- No new npm dependencies without asking the Lead.

## 6. Working with the shared workspace

- File ownership is enforced by the Lead: only touch files inside your
  assigned directories. Never edit `src/styles/*`, `src/app/**`,
  `src/content/**`, `messages/**` or another teammate's section.
- Next.js needs a private build directory per teammate (the shared workspace
  would otherwise corrupt `.next`):
  - designer: `NEXT_DIST_DIR=.next-designer pnpm dev -p 3101` — open
    <http://localhost:3101/ru>
  - builder: `NEXT_DIST_DIR=.next-builder pnpm dev -p 3102` — open
    <http://localhost:3102/ru>
  - docs-qa: `NEXT_DIST_DIR=.next-qa pnpm dev -p 3103`
- Take screenshots for your own review with headless Chrome:
  `google-chrome --headless --disable-gpu --hide-scrollbars --window-size=1440,2400 --screenshot=/tmp/shot.png http://localhost:3101/ru`
  (screenshots land in `/tmp`; the QA teammate produces the final set in
  `docs/qa/screenshots/`).
- The page currently renders placeholder sections. Replace your placeholders
  with the real implementation in the same file path (default export).
- Report back with: files changed, what was implemented, commands run and their
  results, anything that blocks you.

## 7. Content references (do not invent facts)

- Source data was captured from the salon's public profiles on 2026-11-27:
  DIKIDI booking profile (61 services, 6 masters, 4.99 rating), public review
  aggregators (Google/Yandex directories), and the salon's Instagram link
  <https://www.instagram.com/reforma_salon/>. Instagram itself is behind a
  login wall from this environment; do not claim content that is not in the
  content modules.
- Nothing about years of experience, awards, prices, master names or working
  hours may be invented. Use only `src/content/*` and `messages/ru.json`.
