# Site structure and page sections

Status: implemented (QA-verified 2026-11-28)
Owner: Lead
Related:
[ADR 0003](../decisions/0003-single-page-anchor-structure.md) |
[i18n](i18n.md) | [booking flow](booking-flow.md) |
[responsive layout](responsive-layout.md)

## Problem

A local beauty salon needs one page that a visitor can scan in under a minute
on a phone: what the salon does, what it costs, who the masters are, what the
work looks like, what guests say and how to book. The business conversion is a
hand-off to the external DIKIDI booking system, not a flow that lives on the
site.

## Routes

| Route                   | Contents                                                                               |
| ----------------------- | -------------------------------------------------------------------------------------- |
| `/`                     | Redirects to the visitor's preferred locale from `Accept-Language`, `/ru`              |
| `/{locale}`             | The one-page site: hero, ticker, about, services, team, works, reviews,                |
|                         | contacts and footer                                                                    |
| `/{locale}/…`           | Catch-all route (`src/app/[locale]/[...rest]/page.tsx`) renders the localized 404 page |
| `/robots.txt`           | Crawler rules plus the sitemap URL                                                     |
| `/sitemap.xml`          | The three localized home URLs with `hreflang` alternates                               |
| `/manifest.webmanifest` | Web app manifest (name, theme colour, icons)                                           |
| `/icon.svg`             | Favicon / app icon                                                                     |
| `/icon-512.png`         | 512×512 PWA icon referenced by the manifest                                            |
| `/apple-icon.png`       | 180×180 iOS icon (route exists; see the QA report for the link tag note)               |
| `/og/reforma-og.jpg`    | Open Graph share image referenced by every locale's metadata                           |

There are no secondary content routes: the services, masters, works and reviews
are in-page content, not detail pages (ADR 0003). Locale routes are generated at
build time from `routing.locales` in `src/i18n/routing.ts`.

## Sections

The page renders in this order. Anchor ids are language-independent and live in
`src/lib/site.ts` (`sectionIds`).

| #   | Section                                               | Anchor      | Surface                |
| --- | ----------------------------------------------------- | ----------- | ---------------------- |
| —   | SiteHeader — logo, 6 anchor links, locale switcher,   | —           | light sand pill, fixed |
|     | phone and booking CTA; full-screen mobile menu        |             |                        |
| 1   | Hero — label, one `h1`, lead, two CTAs, rating proof, | `#hero`     | warm sand gradient     |
|     | portrait, circular booking CTA, scroll hint           |             |                        |
| 2   | Ticker — infinite marquee of six services             | —           | dark ink               |
| 3   | About — label, `h2`, lead, body, quote, three points, | `#about`    | sand (`section--alt`)  |
|     | two-image collage and a floating stats card           |             |                        |
| 4   | Services — five category tabs, price list, notes, CTA | `#services` | cream/sand             |
| 5   | Specialists — six typographic master cards            | `#team`     | sand (`section--alt`)  |
| 6   | Gallery — filter chips and a 12-photo grid with       | `#works`    | cream/sand             |
|     | a lightbox                                            |             |                        |
| 7   | Reviews — rating summary and eight review cards       | `#reviews`  | sand (`section--alt`)  |
| 8   | Contact — address, hours, phone, booking card, map    | `#contacts` | dark (`data-theme`)    |
| —   | SiteFooter — logo, navigation, categories, contacts,  | —           | dark ink               |
|     | locale switcher, rights line, back-to-top             |             |                        |

The Ticker and the page shell are the only blocks without anchors; the header
navigation, footer navigation and mobile menu all link to the seven anchored
targets. Hero itself contains the page's only `h1`; every other section title is
an `h2` owned by `SectionHeading`, and inner cards use `h3` where they have a
title (the six master names). Service rows are list links without headings.

Verified page structure (2026-11-28): one `h1`, 13 headings total
(`h1`, six `h2`, six `h3`), one `main`, one top-level `header`, one `footer`,
three `nav` landmarks (site header, footer navigation, footer services), all
seven section anchors present. The header utility strip (phone + short hours) is
desktop-only; on mobile the header keeps the logo, locale switcher, booking CTA
and menu trigger, and the full-screen menu carries the seven anchors, booking
CTA, phone, hours and Instagram — no locale switcher is duplicated inside the
menu because it stays visible in the header.

## Behaviour

1. `/` never renders a page: next-intl middleware redirects to a prefixed
   locale URL. All internal links use the locale-aware `Link` wrapper, or a
   plain `<a href="#…">` for in-page anchors.
2. The header is fixed above the hero as an inset pill. It stays on screen,
   gains a shadow after scrolling and always exposes the «Записаться» CTA.
3. Anchors scroll smoothly (`scroll-behavior: smooth` with
   `scroll-padding-top` clearing the fixed header) and are keyboard reachable
   from the skip link target, header, footer and mobile menu.
4. The page is server-rendered for SEO; only the mobile menu, locale switcher,
   service tabs, gallery filter/lightbox and reveal observer are client
   components.
5. The ticker is decorative: the visible track duplicates its content and the
   duplicated copy is `aria-hidden`, so screen readers hear the list once.
6. The mobile menu is a full-screen overlay; it locks body scroll, closes on
   Escape, on the close button and on navigation, and returns focus to the
   trigger.
7. The page emits one `main` landmark (`#main`, the skip-link target), one
   `header`, one `footer` and labelled sections. The skip link is the first
   focusable element.
8. The localized 404 page keeps the header and footer and offers a link home.
9. The document language, title, description, canonical URL, `hreflang`
   alternates, Open Graph/Twitter tags, JSON-LD `BeautySalon`, sitemap entry and
   manifest are generated per locale (see [i18n](i18n.md)).
10. Scroll reveals are progressive enhancement: without JavaScript all content
    is visible; with JavaScript `[data-reveal]` elements fade in once, and
    `prefers-reduced-motion` skips the effect.

## Content

Section copy comes from `messages/ru.json` (mirrored in `be` and `en`) under
`nav`, `hero`, `ticker`, `about`, `services`, `specialists`, `gallery`,
`reviews`, `contact`, `footer`, `common` and `a11y`. Domain data comes from
`src/content/` getters with the active locale: `getServiceCategories`,
`getSpecialists`, `getReviews`, `getGallery`, `getAddressParts`,
`getBookingUrl` and `getMasterBookingUrl`. The header and footer read
`navItems` and `sectionIds` from `src/lib/site.ts`.

## Acceptance criteria

- [x] `/{locale}` returns 200 for `ru`, `be` and `en`; `/` redirects.
- [x] All seven anchors exist exactly once and are reachable from the header,
      footer and mobile menu.
- [x] There is exactly one `h1` on the page.
- [x] The 404 page renders in the active locale and links home.
- [x] All sections render on all three locales from the catalogues and content
      modules — no dangling keys.
- [x] The page builds statically for the three locales.
- [x] The header CTA and mobile menu behave as specified on phones and desktop.
- [x] No horizontal overflow at 360 px, 390 px, 768 px and 1440 px.

## Out of scope

- Additional routes (service detail pages, blog, gallery archive, legal pages
  beyond the single-page disclaimer notes).
- A contact form, CMS or admin panel; the only conversion is the DIKIDI link.
- Server-side personalisation or tracking.

## Verification

`pnpm build`, `pnpm start` then `curl` each locale; headless-Chrome screenshots
per section; keyboard pass. Results: `/ru`, `/be`, `/en` return 200; `/` returns
307 to a locale; unknown locale paths return 404 with the localized designed
not-found page (verified in the browser after hydration; the pre-hydration
error-shell behaviour is tracked as a low-priority note in the QA report).
Evidence: [docs/qa/2026-11-28-launch.md](../qa/2026-11-28-launch.md).
