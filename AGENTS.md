# AGENTS.md

## Goal

Maintain and extend «Reforma» — a trilingual (ru, be, en) one-page marketing
site for a full-service beauty salon in Volkovysk, Belarus. The page sells the
salon's services, masters, portfolio and reviews, and converts visitors into
online bookings on the external DIKIDI profile. It is statically rendered: no
backend, no form, no database, no analytics and no stored personal data.

## Stack

- Next.js 16 App Router, React 19, TypeScript strict, Turbopack.
- next-intl 4 for locale routing, metadata and message catalogues. Locales are
  `ru` (default), `be`, `en`; `localePrefix: 'always'`; no locale cookie.
- Hand-written CSS Modules and CSS custom properties. No Tailwind, no UI kit, no
  animation library.
- Manrope (display/body) and Caveat (script accents) loaded through
  `next/font/google`; Cormorant Garamond italic vendored as two WOFF2 subsets in
  `public/fonts/` for editorial quotes.
- `next/image` over real salon photography in `public/images/works/`; `sharp` is
  installed for image optimisation. No stock imagery, no CDN fonts, no
  third-party scripts.
- `src/content/` holds typed domain data (salon, services, specialists, reviews,
  gallery, images) with Russian seeds and per-locale overrides in
  `src/content/locales/{be,en}.ts`.
- Vitest for pure logic and content contracts. No end-to-end framework.
- Deployment: Vercel, static prerender per locale.

## Commands

```bash
pnpm dev              # local development, / redirects to a locale
pnpm build            # production build for all locales
pnpm start            # serve the production build
pnpm typecheck        # tsc --noEmit
pnpm lint             # eslint .
pnpm check:i18n       # message parity across ru/be/en
pnpm check:content    # content contract (counts, prices, locale completeness)
pnpm test             # vitest run
pnpm check            # all of the above
pnpm format           # prettier --write .
pnpm format:check     # prettier --check .

NEXT_DIST_DIR=.next-qa pnpm build   # private build dir for parallel work
NEXT_DIST_DIR=.next-qa pnpm start -p 3103
```

Use a private `NEXT_DIST_DIR` whenever several agents or builds share the
workspace. The default dist directory is `.next`; every `.next-*/` directory is
git-ignored.

## Conventions

**Language policy.** User-facing copy is Russian, Belarusian and English. Code,
comments, commits, README, AGENTS and all documentation are English. Russian is
the source: `messages/ru.json` for UI strings and the Russian seeds in
`src/content/*.ts` for domain data. `messages/{be,en}.json` must mirror the
Russian key tree exactly; `src/content/locales/{be,en}.ts` must translate every
seed value. Never ship a partially translated locale.

**Where content lives.** Interface copy (labels, headings, leads, CTAs, notes,
aria labels) goes into the message catalogues under namespaces such as
`hero`, `about`, `services`, `specialists`, `gallery`, `reviews`, `contact`,
`footer`, `a11y`, `common`. Structured domain data (services, prices,
durations, master profiles, review authors and dates, gallery images,
dimensions and categories) goes into `src/content/`; components read it through
the `getServiceCategories`, `getSpecialists`, `getReviews`, `getGallery`,
`getAddressParts` and `getBookingUrl` getters with the active locale. Do not
hardcode user-facing copy in components and do not duplicate facts between the
catalogues and the content modules.

**Facts are not invented.** Prices, service names, durations, master names,
rating counts, opening hours and addresses come only from
`src/content/` and `messages/ru.json`, which are a 2026-11-27 snapshot of the
salon's public DIKIDI profile and public review aggregators. The data still
needs the client's confirmation; see
[docs/content/sources.md](docs/content/sources.md). Never claim years of
experience, awards, certifications or availability that is not in the content
modules. Instagram was not retrievable from this environment (login wall).

**Structure and styling.** One section per folder in `src/components/sections/`
with a `Component.module.css` next to it; layout components live in
`src/components/layout/`; shared primitives in `src/components/ui/`. Reference
design tokens from `src/styles/tokens.css`; never hardcode colours, font sizes,
radii, spacings, shadows or motion durations. Use the global classes from
`src/styles/base.css` and `src/styles/components.css` (`.container`, `.section`,
`.section--alt`, `.section--dark`, `.label`, `.script`, `.serif`, `.ghost-word`,
`.btn`, `.ring-cta`, `.chip`, `.stars`, `.logo`, `.locale-switcher`,
`.section-heading`, `.reveal`). Dark sections flip tokens via
`data-theme="dark"` on the `<section>`.

**Component conventions.** Server components by default; add `'use client'`
only for interactive islands (mobile menu, locale switcher, service tabs,
gallery filter and lightbox, reveal observer). Pass strings as props from server
sections rather than bundling whole catalogues into clients. Interactive
islands must be keyboard operable and restore focus.

**Design rules.** Warm sand editorial: cream/sand surfaces, near-black ink
`#161110`, one terracotta accent `#b1512f` and nothing else in the palette.
Oversized Manrope headlines, uppercase tracked labels, handwritten Caveat
accents, Cormorant Garamond italic quotes. Rounded cards and pill buttons are
inherited from the reference; keep them consistent with the tokens. Master cards
are typographic on purpose — do not add portrait photos that are not verified.
Motion is restrained (fade/translate reveals, slow marquee, hover lifts) and
every non-essential animation stops under `prefers-reduced-motion`.

**Accessibility.** Semantic landmarks (`header`, `nav`, `main`, `section`,
`footer`), exactly one `h1` on the page, ordered heading levels, visible focus
states, keyboard-operable menu, tabs and lightbox (Escape, arrow keys, focus
return), `alt` text for every meaningful image, `aria-hidden` on decorative
SVG, and `prefers-reduced-motion` support. Target WCAG 2.2 AA. Do not remove
the skip link.

**Performance.** No new runtime libraries without asking the Lead. Prefer CSS
and tiny client components. Every image needs `width`/`height` (or an aspect
ratio) and a correct `sizes` value. Keep the initial page light: no third-party
tags, no analytics, no external font requests at runtime — `next/font`
self-hosts Manrope and Caveat at build time.

**i18n and SEO.** Every visible change needs all three locales. Dates and
numbers are formatted per locale (`Intl`, `src/lib/format.ts`); prices use the
`BYN` currency code. Metadata lives in `src/app/[locale]/layout.tsx`
(per-locale title/description, canonical, `hreflang` alternates, Open Graph,
Twitter). JSON-LD `BeautySalon` is generated in `src/lib/jsonld.ts`. Sitemap,
robots and manifest live in `src/app/`. If you change the canonical URL logic,
the locale set or the route structure, update the specs and add an ADR.

**External services and privacy.** The site only links out: DIKIDI for booking,
Google Maps, Instagram, `tel:` and `https://wa.me` are not used. External links
open in a new tab with `rel="noopener noreferrer"`. No cookies are set (the
locale is in the URL only); no personal data is collected or stored. Never add
forms that post to a server without a privacy review and an ADR.

**Routing and 404.** There is exactly one content route, `/{locale}` (ADR 0003).
Unknown paths inside a locale fall through
`src/app/[locale]/[...rest]/page.tsx` to the localized `not-found` page; keep it
that way instead of adding catch-all content. `/` is redirected to a locale by
the next-intl middleware in `src/proxy.ts`.

**Licence.** Code is MIT (`LICENSE`); site copy and photography belong to the
salon and may not be reused. Keep the MIT copyright line when copying code.

**Git.** Small, descriptive English commits. Do not commit `.next*`,
`node_modules`, `.pnpm-store`, `.env*`, local screenshots or generated test
output. The repository is a submodule of `kuzminklk/artificial-intelligence` at
`web/reforma`.

## Documentation map

- `docs/specs` — behaviour and acceptance criteria: site structure, i18n,
  services and pricing, portfolio and gallery, booking flow, accessibility,
  responsive layout.
- `docs/decisions` — architecture decision records (context, decision,
  consequences, alternatives).
- `docs/design` — design brief, visual language and typography.
- `docs/content` — content provenance, capture date and open client questions.
- `docs/ops` — Vercel project, deployment runbook, rollback and troubleshooting.
- `docs/qa` — verification reports and screenshots.

Update the relevant spec and add an ADR when changing behaviour, content policy,
visual language or infrastructure.
