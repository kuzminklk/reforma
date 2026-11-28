# Site structure and page sections (v2)

Status: implemented (v2 — QA-verified 2026-11-28)
Owner: Lead
Related:
[ADR 0003](../decisions/0003-single-page-anchor-structure.md) |
[ADR 0008](../decisions/0008-v2-photography-led-redesign.md) |
[i18n](i18n.md) | [booking flow](booking-flow.md) |
[responsive layout](responsive-layout.md)

## Problem

A local beauty salon needs one page that a visitor can scan in under a minute
on a phone: what the salon does, what it costs, who the masters are, what the
work looks like, what guests say and how to book. The business conversion is a
hand-off to the external DIKIDI booking system, not a flow that lives on the
site. v2 raises the bar: the page is now a photography-led editorial magazine
with real Instagram material, a rosewood signature and eleven distinct chapters.

## Routes

| Route                                           | Contents                                                                  |
| ----------------------------------------------- | ------------------------------------------------------------------------- |
| `/`                                             | Redirects to the visitor's preferred locale from `Accept-Language`, `/ru` |
| `/{locale}`                                     | The one-page v2 site: hero, facts, about, services, interlude, team,      |
|                                                 | works, instagram, reviews, promotions, contacts, footer                   |
| `/{locale}/…`                                   | Unknown paths render the localized 404 page                               |
| `/robots.txt`                                   | Crawler rules plus the sitemap URL                                        |
| `/sitemap.xml`                                  | The three localized home URLs with `hreflang` alternates                  |
| `/manifest.webmanifest`                         | Web app manifest (name, theme colour, icons)                              |
| `/icon.svg`, `/apple-icon.png`, `/icon-512.png` | App icons                                                                 |
| `/og/reforma-og.jpg`                            | Open Graph share image (v2, 1200×630)                                     |

There are no secondary content routes: services, masters, works, Instagram,
reviews and promotions are in-page chapters (ADR 0003). Locale routes are
generated at build time from `routing.locales` in `src/i18n/routing.ts`.

## Sections

The page renders in this order. Eight chapters are numbered via
`SectionHeading index`; the FactStrip and the Interlude are unnumbered editorial
bands. Anchors are language-independent (`src/lib/site.ts` for the six
navigation targets; the Instagram and Promotions bands carry their own ids).

| #   | Section                                                                                                                                                                                                                            | Anchor / number | Surface             |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- | ------------------- |
| —   | SiteHeader — logo, 6 anchor links, locale switcher, phone, booking CTA; full-screen mobile menu                                                                                                                                    | —               | light pill, fixed   |
| 1   | Hero — label, one `h1` (two lines + serif-rose accent word), lead, two CTAs, rating proof, parallax portrait in an arch frame, detail card, script accent, 5-year stamp, circular booking CTA, scroll hint, service ribbon marquee | `#hero`         | warm sand + grain   |
| 2   | FactStrip — “Reforma в цифрах”: 5 years, 1918+ Instagram followers, 179 DIKIDI ratings, 61 services (count-up)                                                                                                                     | —               | thin sand band      |
| 3   | About — numbered `01`, statement, body, three points, serif quote, CTA, photo collage (team + interior + process + brand mark) with captions, stats row, Instagram link                                                            | `#about`        | sand                |
| 4   | Services — numbered `02`, five photography cards as the ARIA tablist over the full 61-item price list, category lead, two notes, “И ещё” brows/cosmetology cards + transfer badge, booking CTA                                     | `#services`     | cream               |
| 5   | Interlude — full-bleed parallax photograph, script accent, serif statement, caption                                                                                                                                                | —               | dark editorial band |
| 6   | Specialists — numbered `03`, six editorial cards with real work images, rose tint, “Работа мастера” tag, name/role/bio/chips, rating + reviewsCount, per-master DIKIDI link, note                                                  | `#team`         | sand                |
| 7   | Gallery — numbered `04`, 16 real works, seven filters with counts, magazine masonry, caption overlays, portaled lightbox with thumbnail rail, Instagram CTA, consent note                                                          | `#works`        | cream               |
| 8   | Instagram — numbered `05`, follower/post proof (1918 / 200), 10 real posts in a horizontal snap rail (kind badge, caption, likes, localized date, permalink), source note, CTA                                                     | `#instagram`    | sand + rose aura    |
| 9   | Reviews — numbered `06`, rating plaque, one featured serif review, grid of the remaining seven, DIKIDI CTA card                                                                                                                    | `#reviews`      | cream               |
| 10  | Promotions — numbered `07`, two editorial cards: free transfer (DIKIDI CTA) and gift certificates (Instagram CTA)                                                                                                                  | `#promotions`   | cream + rose card   |
| 11  | Contact — numbered `08`, dark chapter: heading + script accent, mirror photo in an arch frame, glass booking card, address/map, phone/Instagram, full week hours, transfer + certificate perks                                     | `#contacts`     | dark ink            |
| —   | SiteFooter — oversized wordmark + script accent, tagline, socials, light locale switcher, navigation, service categories, contacts, rights, credits, back-to-top                                                                   | —               | dark ink            |

The page shell also renders a scroll-progress rail and a sticky booking pill
(past the hero, hidden over the contact block and when it would cover another
CTA). The navigation keeps the six original anchors; Instagram and Promotions
are reachable by scrolling.

## Behaviour

1. `/` never renders a page: next-intl middleware redirects to a prefixed
   locale URL. Internal links use the locale-aware `Link` wrapper, or a plain
   `<a href="#…">` for in-page anchors.
2. The header is fixed above the hero as an inset pill. It stays on screen,
   gains a shadow after scrolling and always exposes the booking CTA.
3. Anchors scroll smoothly with `scroll-padding-top` clearing the fixed header;
   section numbering (`01`–`08`) gives the page its magazine structure.
4. The page is server-rendered; only the mobile menu, locale switcher, service
   tabs, gallery filter/lightbox, parallax media, count-up stats, sticky booking
   and reveal observer are client components.
5. The hero ribbon and every `Marquee` are decorative: the duplicated track is
   `aria-hidden`, so screen readers hear the list once.
6. The mobile menu is a full-screen overlay; it locks body scroll, closes on
   Escape / close button / navigation, returns focus to the trigger and keeps
   the locale switcher in the header.
7. The page emits one `main` landmark (`#main`, the skip-link target), one
   top-level `header`, one `footer`, three `nav` landmarks and labelled
   sections. The skip link is the first focusable element.
8. The localized 404 page keeps the header and footer and offers a link home.
9. The document language, title, description, canonical URL, `hreflang`
   alternates, Open Graph/Twitter tags, JSON-LD `BeautySalon` (with
   `foundingDate: '2021'`, localized `slogan`, `aggregateRating`), sitemap entry
   and manifest are generated per locale (see [i18n](i18n.md)).
10. Scroll reveals/mask reveals are progressive enhancement: without JavaScript
    all content is visible; with JavaScript elements fade/wipe in once, and
    `prefers-reduced-motion` skips all of it.
11. The sticky booking pill appears after the hero, hides while the contact
    block is in view and never covers another booking CTA; it is removed from
    the tab order when hidden.
12. The scroll-progress rail is decorative (`aria-hidden`); the page remains
    fully usable without it.

## Content

Section copy comes from `messages/ru.json` (mirrored in `be`/`en`) under `nav`,
`hero`, `ribbon`, `facts`, `about`, `services`, `interlude`, `specialists`,
`gallery`, `instagram`, `reviews`, `promotions`, `contact`, `footer`, `sticky`,
`common`, `a11y`. Domain data comes from `src/content/` getters with the active
locale: `getServiceCategories`, `getAdditionalServices`, `getSpecialists`,
`getReviews`, `getGallery`, `getInstagramPosts`, `getPromotions`,
`getAddressParts`, `getBookingUrl`, `getMasterBookingUrl`. Image refs live in
`src/content/images.ts`; signature facts in `salon.signature`.

## Acceptance criteria

- [x] `/{locale}` returns 200 for `ru`, `be` and `en`; `/` redirects.
- [x] All navigation anchors exist and the eight numbered chapters render in
      order (hero → … → contacts); `#instagram` and `#promotions` are present.
- [x] There is exactly one `h1` on the page.
- [x] The 404 page renders in the active locale and links home.
- [x] All sections render on all three locales from the catalogues and content
      modules — no dangling keys (188 leaf keys in parity).
- [x] The page builds statically for the three locales.
- [x] Header CTA, mobile menu, sticky pill and scroll progress behave as
      specified on phones and desktop.
- [x] No horizontal overflow at 360 px, 390 px, 768 px and 1440 px.

## Out of scope

- Additional routes (service detail pages, blog, Instagram archive).
- A contact form, CMS or admin panel; the conversion is the DIKIDI link.
- Server-side personalisation or tracking.

## Verification

`pnpm build`, `pnpm start` then `curl` each locale; headless-Chrome screenshots
per section; keyboard and interaction pass. Full evidence, including the live
deployment verification, is in
[docs/qa/2026-11-28-v2-redesign.md](../qa/2026-11-28-v2-redesign.md).
