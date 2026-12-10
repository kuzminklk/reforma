# AGENTS.md

## Goal

Maintain and extend «Reforma» — a trilingual (ru, be, en) one-page marketing
site for a full-service beauty salon in Volkovysk, Belarus. The page sells the
salon's services, masters, portfolio, Instagram life and reviews, and converts
visitors into online bookings on the external DIKIDI profile. It is statically
rendered: no backend, no form, no database, no analytics and no stored personal
data.

v2 is the current art direction: photography-led, magazine-like, with the
salon's real Instagram material and a rosewood signature. The v1 warm-sand page
is documented for history in
[docs/qa/2026-11-28-launch.md](docs/qa/2026-11-28-launch.md); the v2 brief is
[docs/design/redesign-v2.md](docs/design/redesign-v2.md) (Lead-owned).

## Stack

- Next.js 16 App Router, React 19, TypeScript strict, Turbopack.
- next-intl 4 for locale routing, metadata and message catalogues. Locales are
  `ru` (default), `be`, `en`; `localePrefix: 'always'`; no locale cookie.
- Hand-written CSS Modules and CSS custom properties. No Tailwind, no UI kit, no
  animation library.
- Manrope (display/body), Caveat (script accents) and Cormorant Garamond
  (statements and numbers, normal + italic) loaded through `next/font/google` at
  build time; no runtime font requests.
- `next/image` over the salon's own photography in `public/images/v2/` plus a
  small set of licensed Unsplash atmosphere photographs (`sharp` is installed
  for image optimisation). Never commit remote image URLs, hotlink Instagram CDN
  files or add stock photos of people presented as clients or masters.
- `src/content/` holds typed domain data: `salon.ts` (contact details plus
  `salon.signature` facts), `services.ts` (61 priced services + 5 categories +
  2 additional services), `specialists.ts` (6 masters with a real `workImage`),
  `reviews.ts` (8 reviews), `gallery.ts` (16 works), `instagram.ts` (10 posts),
  `promotions.ts` (transfer + certificate) and `images.ts` (v2 image refs);
  per-locale overrides live in `src/content/locales/{be,en}.ts`.
- Vitest for pure logic and content contracts. No end-to-end framework.
- Deployment: Vercel, static prerender per locale.

## Commands

```bash
pnpm dev              # local development, / redirects to a locale
pnpm build            # production build for all locales
pnpm start            # serve the production build
pnpm typecheck        # tsc --noEmit
pnpm lint             # eslint .
pnpm check:i18n       # message parity across ru/be/en (192 leaf keys)
pnpm check:content    # content contract (counts, prices, locale completeness)
pnpm test             # vitest run
pnpm check            # all of the above
pnpm format           # prettier --write .
pnpm format:check     # prettier --check .

NEXT_DIST_DIR=.next-qa pnpm build   # private build dir for parallel work
NEXT_DIST_DIR=.next-qa pnpm start -p 3205
```

Use a private `NEXT_DIST_DIR` and a private port whenever several agents or
builds share the workspace (the Lead uses `:3000`). The default dist directory is
`.next`; every `.next-*/` directory is git-ignored.

## Conventions

**Language policy.** User-facing copy is Russian, Belarusian and English. Code,
comments, commits, README, AGENTS and all documentation are English. Russian is
the source: `messages/ru.json` for UI strings and the Russian seeds in
`src/content/*.ts` for domain data. `messages/{be,en}.json` must mirror the
Russian key tree exactly (192 leaf keys); `src/content/locales/{be,en}.ts` must
translate every seed value — including review authors, gallery alt/caption,
Instagram captions, additional services and promotions. Never ship a partially
translated locale.

**Where content lives.** Interface copy goes into the message catalogues under
namespaces `meta`, `nav`, `common`, `hero`, `ribbon`, `facts`, `about`,
`services`, `interlude`, `specialists`, `gallery`, `instagram`, `promotions`,
`reviews`, `contact`, `footer`, `sticky`, `a11y`, `notFound`. Structured domain
data (services and prices, master profiles and work images, review authors and
dates, gallery items and dimensions, Instagram posts, promotions, signature
facts, image refs) goes into `src/content/` and is read through the getters in
`src/content/index.ts` with the active locale: `getServiceCategories`,
`getAdditionalServices`, `getSpecialists`, `getReviews`, `getGallery`,
`getInstagramPosts`, `getPromotions`, plus `getAddressParts`, `getBookingUrl`
and `getMasterBookingUrl` from `salon.ts`. Do not hardcode user-facing copy in
components and do not duplicate facts between the catalogues and the content
modules.

**Facts are not invented.** Prices and durations come from `services.ts`;
ratings from `reviews.ts` / `salon.stats`; Instagram data from `instagram.ts`;
signature facts (founded 2021, 5 years, 1918 followers, 200 posts, 61 services,
transfer from 200 BYN) from `salon.signature`. The data is a 2026-11-27/28
snapshot of the salon's public DIKIDI profile, public review aggregators and
Instagram and still needs the client's confirmation — see
[docs/content/sources.md](docs/content/sources.md). Never claim experience,
awards, certifications or availability that is not in the content modules.

**Photography policy.** Real salon photography is the default: Instagram and
DIKIDI material for hero/about/services/gallery/instagram/promotions/contact.
Licensed Unsplash atmosphere photos are allowed only as atmosphere, credited in
[docs/content/image-credits.md](docs/content/image-credits.md), and must never
be captioned or alt-texted as the salon team, a client or a master's work. When
in doubt, check the credit table and the image refs in `src/content/images.ts`.
New images must be downloaded, resized and committed under `public/images/v2/`;
never hotlink Instagram or Unsplash CDN URLs.

**Structure and styling.** One section per folder in `src/components/sections/`
with a `Component.module.css` next to it; layout components live in
`src/components/layout/`; shared primitives in `src/components/ui/`. Reference
design tokens from `src/styles/tokens.css`; never hardcode colours, font sizes,
radii, spacings, shadows or motion durations. Use the global classes from
`src/styles/base.css` and `src/styles/components.css` (`.container`,
`.section`, `.section--sand/--cream/--alt/--dark`, `.kicker`,
`.section-head`, `.label`, `.script`, `.serif`, `.statement`, `.ghost-word`,
`.btn` + variants, `.link-underline`, `.image-frame(--arch/--cream/--round)`,
`.image-tint`, `.image-zoom`, `.stamp`, `.glass-card`, `.card-soft`, `.marquee`,
`.sticky-book`, `.scroll-progress`, `.reveal`, `.mask-reveal`). Dark sections
flip tokens via `data-theme="dark"` on the `<section>`.

**Section composition.** The page renders: Hero (no number), FactStrip (unnumbered
band), About (`01`), Services (`02`), Interlude (unnumbered editorial pause),
Specialists (`03`), Gallery (`04`), Instagram feed (`05`), Reviews (`06`),
Promotions (`07`), Contact (`08`), Footer. Numbered sections use
`SectionHeading` with `index="NN"`, `label`, `title` (may contain `<em>` for a
serif-italic rose accent word), `lead`, optional `aside`; titles are rendered by
the section, not hardcoded in layout.

**Component conventions.** Server components by default; add `'use client'`
only for interactive islands (mobile menu, locale switcher, services tabs,
gallery filter and lightbox, parallax media, count-up stats, sticky booking,
reveal observer). Pass strings as props from server sections rather than
bundling whole catalogues into clients. Interactive islands must be keyboard
operable and restore focus. Motion primitives must guard
`prefers-reduced-motion` themselves (parallax returns early, count-up skips,
marquee stops, mask reveal is disabled by CSS).

**Design rules — v2 rosewood.** Warm sand/cream surfaces, near-black ink
`#161110`, and the salon's rosewood signature `--rose-600 #8e2f3c` as the single
accent. Use rose sparingly: script and italic accents, stamps, hovers, the
scroll-progress rail, one rose promotion card. Cormorant Garamond is reserved
for statements, numbers and quote passages; Manrope for UI/body; Caveat for
handwritten accents. Photography is the hero: arch and rounded frames, warm
cream borders, soft deep shadows, captions over photography with tint scrims.
Alternate warm panels and exactly one dark contact + footer chapter. No gradients
that introduce new hues, no glass-morphism except the defined `.glass-card`.

**Accessibility.** Semantic landmarks (`header`, `nav`, `main`, `section`,
`footer`), exactly one `h1`, ordered heading levels, visible focus states,
keyboard-operable menu, tabs, filters and lightbox (Escape, arrow keys, focus
return), `alt` text for every meaningful image, `aria-hidden` on decorative
SVG, and `prefers-reduced-motion` support. Target WCAG 2.2 AA. Do not remove the
skip link; the hero `h1` builds its accessible name from `titleLine1`,
`titleAccent` and `titleLine2` (fix `537f11a` — keep it in sync when the title
copy changes).

**Performance.** No new runtime libraries without asking the Lead. Prefer CSS
and tiny client components. Every image needs `width`/`height` (or `fill` inside
an aspect-ratio frame) and a correct `sizes` value. Keep the initial page light:
no third-party tags, no analytics, no external font requests at runtime.

**i18n and SEO.** Every visible change needs all three locales. Dates and
prices are formatted per locale (`src/lib/format.ts`); prices use the `BYN`
currency code. Metadata lives in `src/app/[locale]/layout.tsx` (per-locale
title/description, canonical, `hreflang` alternates, Open Graph, Twitter).
JSON-LD `BeautySalon` (with `foundingDate: '2021'`, localized `slogan`,
`aggregateRating`) is generated in `src/lib/jsonld.ts`. Sitemap, robots and
manifest live in `src/app/`. If you change the canonical URL logic, the locale
set or the route structure, update the specs and add an ADR. Number formatting
in client components must use the active locale, not a hardcoded `ru-RU`
(`StatCounter` takes a `locale` prop — pass it from server sections).

**External services and privacy.** The site only links out: DIKIDI for booking
(profile + per-master deep links), Google Maps, Instagram (`@reforma_salon`),
`tel:` links and the certificate enquiry to Instagram. External links open in a
new tab with `rel="noopener noreferrer"`. The footer carries a small localized
credit line linking to the Digital Belarus project, the author's personal site
and the GitHub source repository. No cookies are set (the locale is in the URL
only); no personal data is collected or stored. Never add forms that
post to a server without a privacy review and an ADR.

**Routing and 404.** There is exactly one content route, `/{locale}` (ADR 0003).
Unknown paths inside a locale fall through
`src/app/[locale]/[...rest]/page.tsx` to the localized `not-found` page; keep it
that way instead of adding catch-all content. `/` is redirected to a locale by
the next-intl middleware in `src/proxy.ts`.

**Licence.** Code is MIT (`LICENSE`); site copy and photography belong to the
salon and may not be reused. Keep the MIT copyright line when copying code.

**Git.** Small, descriptive English commits, one change per commit, ending with
attribution trailers after a blank line:

```text
Agent: Antigravity
Model: Gemini 4 Neon (High)
```

Use the actual harness and model that produced the commit, with effort/tier
qualifiers in parentheses. `Orchestrator` is reserved for Antigravity
plan/execute runs (earlier Antigravity orchestrator commits carry
`Model: Gemini 4 Neon (High, Orchestrator)`; historical v1/v2 commits carry
`Agent: DeepSeek Harness` / `Model: DeepSeek V4.1 Flash (Max)`) and is never
added to a DeepSeek Harness trailer. Add trailers
with `git commit --trailer`, keep them as the final block with no duplicate
entries when amending, and never put agent or model names into website copy,
message catalogues or application code. Rewriting published history is allowed
only when explicitly requested by the repository owner. Do not commit `.next*`,
`node_modules`, `.pnpm-store`, `.env*`, local screenshots or generated test
output. The repository is a submodule of `kuzminklk/artificial-intelligence` at
`web/reforma`.

## Documentation map

- `docs/specs` — behaviour and acceptance criteria: site structure, i18n,
  services and pricing, portfolio and gallery, booking flow, accessibility,
  responsive layout.
- `docs/decisions` — architecture decision records (context, decision,
  consequences, alternatives); 0008 documents the v2 photography-led redesign
  (superseding 0004/0005), 0009 records the aerial editorial refinement, and
  0010 documents the Silke-inspired visual system and curated studio
  photography.
- `docs/design` — v2 redesign brief (Lead-owned), visual language, typography and
  the Silke reference screenshots.
- `docs/content` — content provenance, image credits (Lead-owned) and open
  client questions.
- `docs/ops` — Vercel project, deployment runbook, rollback and troubleshooting.
- `docs/qa` — verification reports and screenshots (`screenshots/v2/` for the
  current design, `screenshots/` for the v1 launch evidence). The current report
  is [2026-11-28-v2-redesign.md](docs/qa/2026-11-28-v2-redesign.md); all reported
  defects (D1–D9) are fixed — keep the fixes in mind when editing the hero
  `h1`, `StatCounter`, photo credits/labelling and gallery/Instagram scrims.

Update the relevant spec and add an ADR when changing behaviour, content policy,
visual language or infrastructure.
