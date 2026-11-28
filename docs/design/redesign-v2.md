# Reforma v2 — art direction and implementation brief

Second design pass for the «Reforma» salon website. The first version shipped a
competent warm-sand editorial page; v2 turns it into a photography-led,
magazine-like experience with the salon's real Instagram material and a
rosewood signature drawn from the salon itself.

Visual reference: **Silke — Premium Hair Salon Website** (see
[`docs/design/reference/silke-reference-00…07.jpg`](reference/)) and the v2
hero mock [`docs/design/reference/v2-hero-mock.png`](reference/v2-hero-mock.png).

## 1. What is new in v2

- **Real photography.** 52 new assets in `public/images/v2/` come from the
  salon's own Instagram (`@reforma_salon`, captured 2026-11-28: client
  portraits, work, team, brand mark) plus a small set of licensed Unsplash
  atmosphere photos. No stock model is presented as a client or master.
- **Signature rosewood.** The palette gains the salon's real rose/red signature:
  `--rose-*` tokens and `--accent` now rosewood (`#8e2f3c`). Sand, cream and
  ink stay the base. Use rose sparingly: script, italic accents, stamps, hovers,
  the progress rail, one rose panel.
- **Bigger editorial type.** New display scale (`--fs-hero`, `--fs-display`,
  `--fs-statement`), serif (Cormorant Garamond, normal + italic) for statements
  and numbers, Caveat for handwritten accents, Manrope for UI.
- **New sections:** FactStrip, Instagram feed, Promotions (transfer /
  certificates) and an editorial Interlude. Services and Specialists are
  redesigned; the Gallery is rebuilt from the new material.
- **Deeper motion:** mask reveals, parallax media, count-up stats, marquees,
  scroll progress rail, sticky booking pill — all disabled under
  `prefers-reduced-motion`.
- **Real facts:** 5 years together (opened 2021), 1918 Instagram followers, 200
  posts, 179 DIKIDI ratings / 81 reviews, 61 priced services, 6 masters, free
  taxi transfer for bookings from 200 BYN, gift certificates.

## 2. Design language rules

**Rhythm.** Alternate warm panels (`section--sand`, default sand-50, `--cream`)
and exactly one dark panel (`section--ink` / `--dark`) plus the dark contact
block. Sections breathe: `--section-y` (5–10rem), `--container` 86rem,
`--gutter`.

**Kickers.** Every section starts with a numbered kicker: the
`SectionHeading` component (`index="02"`, `label`, `title`, `lead`, `aside`).
Titles may contain `<em>` for a serif italic accent word.

**Photography.** Images are the hero of the page:

- arch crops (`.image-frame--arch`), large rounded cards
  (`.image-frame`), and overlapping collage layers;
- warm cream borders (`.image-frame--cream`), soft deep shadows
  (`--shadow-photo`);
- captions/credits in small labels over the image (`.image-tint` for legibility);
- hover zoom only inside interactive cards (`.image-zoom`);
- never stretch or distort; always `next/image` with real width/height and
  `sizes`.

**Accents.** Caveat script (`.script`) floats near headings/photos; rose
italics inside titles; thin hairlines; circular stamps (`.stamp`); numbered
labels; generous white space around big serif statements (`.statement`).

**Buttons.** Use the shared `Button` (variants `primary`, `outline`, `rose`,
`ghost-rose`, `light`, `ghost-light`, `on-dark`, sizes `md/sm/lg`) and the
`.link-underline` text link. One primary action per block.

**Cards.** `card-soft` on cream surfaces, glass cards over photography
(`glass-card`), no heavy borders; hover = small lift + shadow deepening.

**Motion.** Reveal on scroll (`Reveal` with `delay`, `MaskReveal` for media,
`ParallaxMedia` for full-bleed photography), `StatCounter` for numbers,
`Marquee` for ribbons. Keep it restrained and always respect reduced motion.

## 3. Content and data

```tsx
import {getLocale, getTranslations} from 'next-intl/server';
import {
  getGallery,
  getInstagramPosts,
  getServiceCategories,
  getSpecialists,
  getReviews,
  getPromotions,
  getAdditionalServices,
} from '@/content';
import {
  heroImages,
  aboutImages,
  serviceImages,
  editorialImages,
  promoCertificate,
  brandLogo,
  contactSalon,
  contactMirror,
} from '@/content/images';
```

- `messages/ru.json` is the copy contract — new namespaces: `hero`, `ribbon`,
  `facts`, `about`, `services` (+extra), `interlude`, `specialists`,
  `gallery` (filters incl. `brows`), `instagram`, `promotions`, `reviews`,
  `contact` (+transfer/certificate), `footer`, `sticky`, `a11y`.
- `src/content/instagram.ts` — 10 real posts (image, likes, ISO date, caption,
  Instagram permalink). Use `getInstagramPosts(locale)`.
- `src/content/promotions.ts` — transfer + certificate promotions with images.
- `src/content/gallery.ts` — 16 works (hair, colour, nails, barber, kids,
  brows); `getGallery(locale)`.
- `getAdditionalServices(locale)` — brows & lashes, cosmetology (no prices).
- `salon.signature` — foundedYear 2021, anniversaryYears 5, followers 1918,
  posts 200, servicesCount 61, transferThresholdByn 200.
- `src/lib/format.ts` — `formatDuration`, `formatPriceValue`, `formatReviewDate`.

**No invented facts.** Prices come from `services.ts`; ratings/reviews from
`reviews.ts` / `salon.stats`; Instagram data from `instagram.ts`. Master cards use
their real work image (`specialist.workImage`) — never a portrait claimed to be
that master.

## 4. Section specs

### Lead-owned (already in progress, do not edit)

SiteHeader, Hero, FactStrip, About, Interlude, Contact, Footer, layout and page
composition.

### Builder A — Services + Specialists

**Services (`id="services"`, 5th section).** Two-part composition:

1. Category cards row: five priced categories, each a `card-soft`/photo card —
   square image (`serviceImages.hair/coloring/nails/massage/cosmetology`), title,
   one-line lead, count of services, price-from. Clicking a card selects the
   corresponding tab (client component).
2. Price list: WAI-ARIA tabs (buttons with `aria-selected`, arrow/Home/End keys)
   and the active category's services as elegant rows — name, duration
   (`formatDuration`), price (`formatPriceValue`, `from`/`free` labels). Rows
   link to the DIKIDI booking (whole-row anchor, external, new tab). Category
   lead above the list and two notes (`services.note`, `services.priceNote`).
3. "И ещё" strip: `getAdditionalServices(locale)` as two photo cards (brows,
   cosmetology) with CTA to Instagram, plus the transfer promo badge.
4. Booking CTA + `allServices` link at the end.

**Specialists (`id="team"`).** Editorial grid of 6 cards using
`specialist.workImage` as the card image (rounded, tinted overlay, caption
`specialists.worksLabel`), with big serif/rose initial or script monogram,
name, role, short bio, specialty chips, rating + `reviewsCount` ICU plural,
external «Записаться к мастеру» link. Vary image heights/aspect for a magazine
feel. Include `specialists.note`.

### Builder B — Gallery + Instagram feed + Reviews

**Gallery (`id="works"`).** 16 real works. Filter chips from
`gallery.filters` (all/hair/color/nails/barber/kids/brows) with `aria-pressed`
and counts; editorial masonry (varied aspect ratios, 2/3/4 columns) with
`.image-zoom` and caption overlay; accessible lightbox (portal above header,
`role="dialog"`, prev/next/Escape/Tab trap, focus restore, `gallery.counter`,
caption, category). Link «Больше работ в Instagram» + consent note.

**Instagram (`id="instagram"`).** «Жизнь салона»: 10 real posts in a
horizontal snap rail (or staggered 2-row strip) showing image, post kind badge,
caption excerpt, likes (`instagram.likes`), localized date and an external
Instagram link. Include follower/posts proof from `salon.signature` and the CTA
`instagram.cta`. Keep it social, warm and clearly sourced
(`instagram.sourceNote`). Client component only for scroll/rail behaviour if
needed; links must work without JS.

**Reviews (`id="reviews"`).** Refined grid: one large featured review card
(serif quote) + smaller cards for the rest (stars, text, service chip, author,
month/year, source badge). Rating summary (5,0; 179 оценок · 81 отзыв) with
DIKIDI link. 8 reviews from `getReviews(locale)`.

### Builder C — Contact + Promotions + Footer

**Promotions (`id="promotions"` or as part of contact):** section with
`getPromotions(locale)` — two large editorial cards (transfer, certificates)
combining the promotion image and rose details; CTA per card.

**Contact (`id="contacts"`).** Dark `data-theme="dark"` closing block:

- large heading with script accent, booking card (DIKIDI CTA + note),
  address / hours (full week) / phone / Instagram facts with icons,
  «Открыть на карте», photo (`contactMirror` or `contactSalon`) in an arch
  frame with caption;
- transfer + certificate mini-facts from `contact.transferTitle/Text`,
  `contact.certificateTitle/Text`.

**Footer.** Dark continuation: oversized wordmark + script accent, tagline,
navigation columns (anchors, service categories, contacts), social links,
locale switcher (light), rights + credits + back-to-top. Pass the annual year
from the server.

## 5. Working agreements

- Only touch your own section folders (+ their `*.module.css`). Do not edit
  `src/styles/**`, `src/app/**`, `src/content/**`, `messages/**`, shared
  `src/components/ui/**`, or Lead-owned sections.
- Server components by default; client islands only for tabs/filters/lightbox/
  rails. All copy from `messages/ru.json`; all data via the content getters.
- Keep the existing quality bar: semantic landmarks, one `h1`, ordered headings,
  aria labels, alt/captions for every image, focus states, keyboard operable
  interactive islands, reduced motion, responsive 360–1920 px, no horizontal
  overflow, no layout shift.
- Ping the Lead if a shared primitive/message key is missing — do not edit
  shared files.
- Run `pnpm typecheck` and `pnpm lint`; keep dev servers on private dist dirs:
  `NEXT_DIST_DIR=.next-builder2 pnpm dev -p 3202` (adjust port per builder) or
  `NEXT_DIST_DIR=.next-qa pnpm build` for verification.

## 6. Final page structure (implemented)

| Order | Component       | Anchor        | Section index | Surface                                                            |
| ----- | --------------- | ------------- | ------------- | ------------------------------------------------------------------ |
| 1     | `Hero`          | `#hero`       | —             | warm sand gradient, arch portrait, stamp, ring CTA, ribbon marquee |
| 2     | `FactStrip`     | —             | —             | cream strip, count-up signature numbers                            |
| 3     | `About`         | `#about`      | 01            | sand; statement, collage, stats row                                |
| 4     | `Services`      | `#services`   | 02            | sand; photo-card tablist, price panel, extras, transfer badge      |
| 5     | `Interlude`     | —             | —             | full-bleed photograph + serif statement                            |
| 6     | `Specialists`   | `#team`       | 03            | sand; staggered work-image cards                                   |
| 7     | `Gallery`       | `#works`      | 04            | cream; 16 works, filters, lightbox                                 |
| 8     | `InstagramFeed` | `#instagram`  | 05            | sand; 10 real posts, CSS snap rail                                 |
| 9     | `Reviews`       | `#reviews`    | 06            | sand; rating plaque, featured quote, grid                          |
| 10    | `Promotions`    | `#promotions` | 07            | cream; transfer + certificate cards                                |
| 11    | `Contact`       | `#contacts`   | 08            | dark ink; booking card, facts, hours, photo                        |
| 12    | `SiteFooter`    | —             | —             | dark ink; oversized wordmark, columns                              |

Shared page chrome: `SiteHeader` (floating pill), `ScrollProgress` rail,
`StickyBooking` pill (hides under contact/other booking CTAs), `RevealObserver`
(scroll reveals, masks and progress rail).

## 7. Photography and content capture

- The salon's own Instagram profile `@reforma_salon` was captured on
  2026-11-28 through the authenticated Composio MCP connection (Instagram
  toolkit + AnyAPI public-profile route): 60 posts / 85 media imported, 10 posts
  curated into `src/content/instagram.ts` (captions, likes, permalinks), 16
  works into `src/content/gallery.ts`, 4 hero/about/contact photos, the salon
  logo and the certificate/transfer promo images.
- Ten atmospheric photographs were licensed from Unsplash (free licence) and
  lightly used between the real salon photography — see
  `docs/content/image-credits.md` for every file, photographer and post source.
- All Instagram media was downloaded and re-encoded locally
  (`public/images/v2/`, progressive JPEG, max 1800–2000 px). The site never
  hotlinks Instagram CDN URLs, so signed URLs expiring cannot break images.
- Baked-in Instagram overlay text was cropped out of reused reel covers
  (`gallery/hair-wash`, `gallery/portrait-bob`, `about/process`).

## 8. Motion and performance budget

- Reveal variants (`fade`, `scale`, mask wipe) via one IntersectionObserver;
  parallax only on hero/interlude wrappers; count-ups only on signature numbers;
  two CSS marquees; no animation library.
- All client islands are tiny: `ServiceTabs`, `GalleryGrid`/`Lightbox`,
  `LocaleSwitcher`, `MobileMenu`, `StickyBooking`, `ScrollProgress`,
  `RevealObserver`, `StatCounter`, `ParallaxMedia`.
- `next/image` (AVIF/WebP) with explicit dimensions and `sizes` everywhere;
  hero image priority, the rest lazy.
- Reduced motion: reveals resolve immediately, marquees become scrollable,
  parallax and count-ups are disabled.
