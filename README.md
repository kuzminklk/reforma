## About

### Description

«Reforma» is the website of a full-service beauty salon in Volkovysk, Belarus:
ул. Карла Маркса, 3 — hair, colouring, nails, barbering, brows, cosmetology,
massage and ENDOSPHERES. It is a trilingual one-page site (Russian, Belarusian,
English) with a photography-led, magazine-like narrative: hero, fact strip,
about spread, the full 61-service price catalogue with five photography tabs,
an editorial interlude, six masters, a 16-work portfolio with an accessible
lightbox, a 10-post Instagram feed, eight real guest reviews, two promotions
and a dark contact chapter.

The site does not take bookings itself. Every "book" call to action is an
external link to the salon's public DIKIDI profile
(`reforma_salon_krasoty_1901941`), optionally deep-linked to a specific master;
phone, maps, Instagram and the gift-certificate enquiries are also plain
external links. There is no backend, no form, no cookie and no stored personal
data.

The v2 visual language is a warm sand editorial world with the salon's real
rosewood signature: cream and sand surfaces, near-black ink, rose accents used
sparingly, oversized Manrope headlines with serif-italic accent words,
handwritten Caveat accents, and large salon photography in arch and rounded
frames. Master cards are built from each specialist's real work image — never a
stock portrait claimed to be the master.

![Reforma home page](docs/qa/screenshots/v2/desktop-hero.jpg)

### Technologies

Development: Visual Studio Code, Antigravity and DeepSeek Harness (Agent Team)  
Framework: Next.js 16 (App Router), React 19, TypeScript (strict)  
Internationalisation: next-intl 4 — Russian (`ru`), Belarusian (`be`), English (`en`)  
Styling: hand-written CSS Modules, CSS custom properties and design tokens  
Typography: Manrope, Caveat and Cormorant Garamond (normal + italic) via
`next/font` at build time  
Imagery: the salon's own work, team and Instagram photography through
`next/image` (sharp-backed optimisation, AVIF/WebP), plus a small set of
licensed Unsplash atmosphere photographs — see
[docs/content/image-credits.md](docs/content/image-credits.md)  
Motion: CSS transitions/keyframes plus small client primitives (parallax,
count-up stats, sticky booking pill, scroll-progress rail), all disabled under
`prefers-reduced-motion`  
Formatting and checks: Prettier, ESLint, TypeScript, Vitest, custom i18n parity
script  
Deployment: Vercel (statically prerendered locales, security headers, no
runtime dependencies)

### Documentation

- [AGENTS.md](AGENTS.md) — project guide for artificial-intelligence agents
- [docs/specs](docs/specs) — behaviour specifications and acceptance criteria
- [docs/decisions](docs/decisions) — architecture decision records
- [docs/design](docs/design) — v2 redesign brief, visual language, typography,
  design reference
- [docs/content](docs/content) — content provenance, image credits and open
  client questions
- [docs/ops](docs/ops) — Vercel deployment runbook
- [docs/qa](docs/qa) — verification reports and production screenshots

## State

### Path

Built with DeepSeek Harness and an Agent Team (lead, designers, builders,
Belarusian and English translators, documents and QA).

1. Captured the salon's public profile — 61 services in 5 categories, 6 masters,
   rating and reviews, address, phone and opening hours — on 2026-11-27
   (see [docs/content/sources.md](docs/content/sources.md))
2. Scaffolded Next.js 16 + next-intl with warm-sand design tokens, shared CSS
   primitives, typed content seeds and the Russian message catalogue
3. Implemented v1: floating header and mobile menu, hero, ticker, about,
   services with tabs, typographic master cards, portfolio with lightbox,
   reviews, contact and footer
4. Translated every message and content seed into Belarusian and English;
   documented specs, ADRs, design system, content sources and QA; launched on
   Vercel (QA report
   [docs/qa/2026-11-28-launch.md](docs/qa/2026-11-28-launch.md))
5. **v2 redesign:** captured 2026-11-28 Instagram material from
   `@reforma_salon` and added licensed Unsplash atmosphere photography; added
   the rosewood signature to the design tokens, Cormorant Garamond serif, a new
   editorial type scale and deeper motion (mask reveals, parallax, count-up
   stats, marquees, scroll progress, sticky booking)
6. Rebuilt the composition: FactStrip, editorial About spread, photography-tab
   Services, Interlude, work-image Specialists, 16-work Gallery, Instagram feed,
   refined Reviews, Promotions and a dark-luxe Contact + Footer
7. Translated the v2 additions and re-verified the build, three locales,
   responsive layout, interactions, accessibility and live deployment — see
   [docs/qa/2026-11-28-v2-redesign.md](docs/qa/2026-11-28-v2-redesign.md)
8. Published v2 to Vercel: project `reforma-salon`, commit `7563847`
   (deployment `dpl_HxuhzjWqQ6uZ4ubrB1ntYSgwHxsr`) and the QA-fix commit
   `537f11a` (accessible hero `h1` name + locale-aware stat formatting), live at
   <https://reforma-salon.vercel.app>

### Pages

| Route                   | Contents                                                                                                     |
| ----------------------- | ------------------------------------------------------------------------------------------------------------ |
| `/`                     | Redirects to the visitor's preferred locale, falling back to `/ru`                                           |
| `/{locale}`             | Home: hero, facts, about, services, interlude, team, works, instagram, reviews, promotions, contacts, footer |
| `/{locale}/…`           | Unknown paths render the localized 404 page                                                                  |
| `/robots.txt`           | Crawler rules and sitemap URL                                                                                |
| `/sitemap.xml`          | Three localized home URLs with `hreflang` alternates                                                         |
| `/manifest.webmanifest` | Web app manifest (name, theme colour, icons)                                                                 |
| `/icon.svg`             | Favicon / app icon                                                                                           |
| `/og/reforma-og.jpg`    | Open Graph share image (1200×630)                                                                            |

Sections carry stable anchors: `#hero`, `#about`, `#services`, `#team`,
`#works`, `#instagram`, `#reviews`, `#promotions`, `#contacts` (the FactStrip and
Interlude are unnumbered in-page bands). Navigation keeps the original six
anchors; the Instagram and Promotions chapters are reached by scrolling. There is
no secondary route structure — this is intentionally a single-page site
(ADR 0003).

### To-dos

- Confirm prices, service durations, hours, rating counts, master data and the
  signature facts (founded 2021, 5 years, 1918 followers, 200 posts, transfer
  from 200 BYN) with the salon; the values are a November 2026 snapshot
- Obtain written confirmation for publishing the 16 portfolio photos, the 10
  Instagram posts and the eight guest reviews
- All v2 QA findings (D1–D9) were fixed in commits `537f11a`, `1ca1630` and
  `268e4a1` and re-verified; the open items are the client confirmations,
  Lighthouse/axe-core and CI visual-regression checks listed below. See
  [docs/qa/2026-11-28-v2-redesign.md](docs/qa/2026-11-28-v2-redesign.md)
- Replace the remaining stock atmosphere photographs with salon photography
  when the salon supplies more material
- Add real master portraits only if the salon supplies verified photographs
- Add a custom domain when the salon has one (canonical URLs follow
  `NEXT_PUBLIC_SITE_URL` on the next build)
- Run axe-core/Lighthouse and add visual-regression checks to CI

## Usage

### Requirements

Node.js 24+, pnpm 11+.

### Install

```bash
pnpm install
```

### Run

```bash
pnpm dev          # http://localhost:3000 → redirects to /ru
```

Several agents or builds can run in parallel without corrupting each other's
build output by giving each process a private dist directory:

```bash
NEXT_DIST_DIR=.next-designer pnpm dev -p 3101
NEXT_DIST_DIR=.next-builder  pnpm dev -p 3102
NEXT_DIST_DIR=.next-qa       pnpm dev -p 3103
```

### Build

```bash
pnpm build        # production build, all three locales prerendered
pnpm start        # serve the production build
NEXT_DIST_DIR=.next-qa pnpm build && NEXT_DIST_DIR=.next-qa pnpm start -p 3205
```

### Check

```bash
pnpm check        # typecheck + lint + i18n parity + content contract + unit tests
pnpm typecheck    # tsc --noEmit
pnpm lint         # eslint .
pnpm check:i18n   # message parity across ru/be/en (192 leaf keys)
pnpm check:content # content seed contract (61 services, 6 masters, 16 works, 8 reviews, 10 Instagram posts, 2 promotions)
pnpm test         # vitest run
```

### Format

```bash
pnpm format       # prettier --write .
pnpm format:check # prettier --check .
```

### Visit

Production: **<https://reforma-salon.vercel.app>** (Vercel project
`reforma-salon`, team `kuzminklk-projects`; `/` redirects to a locale).

The canonical base URL is pinned in the Vercel project with
`NEXT_PUBLIC_SITE_URL=https://reforma-salon.vercel.app` (production and
preview), so canonical, `hreflang`, Open Graph, JSON-LD, sitemap and robots URLs
are stable across deployments. Locally the code resolves
`NEXT_PUBLIC_SITE_URL`, then `VERCEL_PROJECT_PRODUCTION_URL`, then `VERCEL_URL`,
then the fallback `https://reforma-salon.vercel.app`; those are only build-time
defaults and no environment variable is required for a successful local build.
See [Deployment](#deployment).

### Clone

```bash
git clone https://github.com/kuzminklk/reforma
```

The project is also a submodule of `kuzminklk/artificial-intelligence` at
`web/reforma`.

## Structure

```text
messages/            ru.json (source), be.json, en.json — every UI string
public/
  images/v2/         v2 photography: hero/, about/, services/, editorial/,
                     gallery/, instagram/, promo/, brand/, contact/ (41 files)
  icon-512.png       PWA icon (the vector mark lives at src/app/icon.svg)
  og/                Open Graph share image (1200×630)
scripts/             i18n parity check
src/app/[locale]/    locale layout, home page, localized 404 and catch-all
src/app/             globals.css, app icons, manifest, robots, sitemap
src/components/
  layout/            SiteHeader (+ mobile menu), SiteFooter
  sections/          Hero, FactStrip, About, Services, Interlude, Specialists,
                     Gallery, Instagram, Reviews, Promotions, Contact
                     (one folder + CSS Module each)
  ui/                Button, SectionHeading, Reveal/MaskReveal, ParallaxMedia,
                     Marquee, StatCounter, StickyBooking, ScrollProgress,
                     LocaleSwitcher, Logo, Stars, Icons, RevealObserver
src/content/         typed salon data: salon (signature facts), services,
                     additionalServices, specialists, reviews, gallery (16),
                     instagram (10), promotions (2), images; locales/be.ts and
                     locales/en.ts overrides
src/i18n/            routing, request config, navigation helpers
src/lib/             site constants, anchors, formatters, JSON-LD
src/styles/          tokens (rosewood), fonts, base layer, shared primitives
tests/               Vitest contract and formatting tests
docs/                specs, decisions, design, content, ops, qa
LICENSE              MIT licence for the code
```

## Content & language policy

The user-facing content is Russian, Belarusian and English; code, comments and
documentation are English. Russian is the source: `messages/ru.json` for
interface copy and the Russian seeds in `src/content/*.ts` for domain data.
Belarusian and English are complete adaptations — `messages/{be,en}.json` mirror
the Russian key tree exactly (192 leaf keys), and `src/content/locales/{be,en}.ts`
translate every service, master, review, author name, gallery caption, Instagram
caption and promotion. `pnpm check:i18n` and the Vitest content contract keep
the three locales in sync.

Brand handling: the wordmark is **Reforma** in all three languages (the Cyrillic
mixed-script spelling «Reформа» appears in directory listings and in the RU
About statement). Product names — DIKIDI, ENDOSPHERES, Instagram — stay
untranslated. The address, phone and opening hours are formatted per locale from
`src/content/salon.ts`. Photography is sourced from the salon with written
permission plus credited Unsplash atmosphere images; see
[docs/content/sources.md](docs/content/sources.md) and
[docs/content/image-credits.md](docs/content/image-credits.md) for provenance and
[docs/specs/i18n.md](docs/specs/i18n.md) for the locale rules.

## Deployment

The site is live on Vercel at **<https://reforma-salon.vercel.app>**: project
`reforma-salon` (id `prj_t715xLpDXBN85zgz6pEkCq8bU7UP`, team
`kuzminklk-projects`), git-connected to `kuzminklk/reforma` with production
branch `main`. Production history: v1 deployment `dpl_9hj69arhTrXBAcSiGwLu1FiM2j2V`
(commit `1c00c35`), QA-fix rebuilds `a6ba7ed`/`28aa261`, the v2 redesign deployment
`dpl_HxuhzjWqQ6uZ4ubrB1ntYSgwHxsr` from commit `7563847`, the v2 QA-fix build
from `537f11a`, and the final photography/contrast fix build
`dpl_3nenbFh1BFrZm5BPDSFeRFrwL13b` from commit `1ca1630`, plus the D8/D9 fix
build from commit `268e4a1` (READY; deployment id in the ops runbook). Each
locale is statically prerendered (`generateStaticParams` over `ru`, `be`, `en`);
there is no server function, no database and no required environment variable.
Settings use the Next.js defaults detected by Vercel: build command `pnpm build`,
install `pnpm install`, output `.next`, Node.js 24.x. The only environment
variable is the pinned `NEXT_PUBLIC_SITE_URL=https://reforma-salon.vercel.app`
(production + preview), which fixes the canonical/hreflang/Open Graph/sitemap
URLs. Adding a custom domain later only needs the domain in the project plus an
updated `NEXT_PUBLIC_SITE_URL`. See the operation runbook
[docs/ops/vercel-deployment.md](docs/ops/vercel-deployment.md),
[ADR 0007](docs/decisions/0007-vercel-deployment.md) and the v2 QA report in
[docs/qa](docs/qa) for the live verification.

Security headers are declared in `next.config.ts`: `X-Content-Type-Options`,
`Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`, plus immutable
caching for `/fonts/**` and weekly caching for `/images/**`.

## Credits

Design direction adapted from the **Silke — Premium Hair Salon Website** concept
(Behance/Contra, RenderForge Digital); the v2 art direction is documented in
[docs/design/redesign-v2.md](docs/design/redesign-v2.md). Photography: the
salon's own Instagram and DIKIDI material (captured 2026-11-28 from
`@reforma_salon`) plus licensed Unsplash atmosphere photographs — full
attribution in [docs/content/image-credits.md](docs/content/image-credits.md).
Typefaces: Manrope, Caveat and Cormorant Garamond (SIL Open Font License), served
through `next/font`. Maps links point to Google Maps; reviews and booking data
come from DIKIDI and public review aggregators. Originally built with DeepSeek
Harness and an Agent Team, and later refined with Antigravity.

The footer closes with a small credit line: the site is part of the
**Digital Belarus** project — «Цифровая Беларусь» in Russian, «Цыфровая
Беларусь» in Belarusian and Digital Belarus in English, following the project's
own brand localization — authored by **Daniil Kuzmin** and published as open
source. Each item links out to the project, the author's personal site and the
GitHub repository.

## License

The code is released under the MIT licence — see [LICENSE](LICENSE). Site copy
and photography belong to the Reforma salon: the portfolio photos are published
with the consent of the guests and must not be reused elsewhere without
permission. Third-party brand names (DIKIDI, ENDOSPHERES, Instagram) remain the
property of their owners.
