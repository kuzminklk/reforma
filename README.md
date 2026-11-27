## About

### Description

«Reforma» is the website of a full-service beauty salon in Volkovysk, Belarus:
ул. Карла Маркса, 3 — hair, colouring, nails, massage and ENDOSPHERES. It is a
trilingual one-page site (Russian, Belarusian, English) with an editorial,
image-led narrative: hero, ticker, about, the full 61-service price catalogue
with five category tabs, six masters, a filterable 12-photo portfolio with a
lightbox, eight real client reviews and a closing contact block.

The site does not take bookings itself. Every "book" call to action is an
external link to the salon's public DIKIDI profile
(`reforma_salon_krasoty_1901941`), optionally deep-linked to a specific master;
phone, maps and Instagram are also plain external links. There is no backend,
no form, no cookie and no stored personal data.

The visual language is a warm sand editorial world adapted from the Silke salon
reference: cream and sand surfaces, near-black ink, a single terracotta accent,
oversized Manrope headlines, handwritten Caveat accents and Cormorant Garamond
italic quotes. Master cards are deliberately typographic because no verified
portrait photography of individual specialists exists.

![Reforma home page](docs/qa/screenshots/desktop-hero.jpg)

### Technologies

Development: Visual Studio Code, DeepSeek Harness and an Agent Team  
Framework: Next.js 16 (App Router), React 19, TypeScript (strict)  
Internationalisation: next-intl 4 — Russian (`ru`), Belarusian (`be`), English (`en`)  
Styling: hand-written CSS Modules, CSS custom properties and design tokens  
Typography: Manrope and Caveat via `next/font`; Cormorant Garamond italic
vendored as WOFF2 for editorial quotes  
Imagery: real salon work photography through `next/image` (sharp-backed
optimisation, AVIF/WebP), no stock images  
Formatting and checks: Prettier, ESLint, TypeScript, Vitest, custom i18n parity
script  
Deployment: Vercel (statically prerendered locales, security headers, no
runtime dependencies)

### Documentation

- [AGENTS.md](AGENTS.md) — project guide for artificial-intelligence agents
- [docs/specs](docs/specs) — behaviour specifications and acceptance criteria
- [docs/decisions](docs/decisions) — architecture decision records
- [docs/design](docs/design) — visual language, typography and the design brief
- [docs/content](docs/content) — content provenance and open client questions
- [docs/ops](docs/ops) — Vercel deployment runbook
- [docs/qa](docs/qa) — verification reports and production screenshots

## State

### Path

Built with DeepSeek Harness and an Agent Team (lead, designer, builder,
Belarusian and English translators, documents and QA).

1. Captured the salon's public profile — 61 services in 5 categories, 6 masters,
   rating and reviews, address, phone and opening hours — on 2026-11-27
   (see [docs/content/sources.md](docs/content/sources.md))
2. Scaffolded Next.js 16 + next-intl with the warm-sand design tokens, shared
   CSS primitives, typed content seeds and the Russian message catalogue
3. Implemented the single-page sections: floating header and mobile menu, hero,
   ticker, about, services with tabs, typographic master cards, filterable
   portfolio with lightbox, reviews, contact and footer
4. Translated every message and content seed into Belarusian and English
5. Documented the specs, decisions, design system, content sources and QA
   evidence
6. Prepared the static build for Vercel — per-locale prerendering, canonical and
   `hreflang` alternates, JSON-LD, sitemap, robots, manifest and security
   headers
7. Verified the production build with headless Chrome: three locales, metadata,
   responsive layout, keyboard interactions, console/network health and real
   screenshots ([docs/qa/2026-11-28-launch.md](docs/qa/2026-11-28-launch.md))
8. Published to Vercel and verified production — project `reforma-salon`,
   initial deployment `dpl_9hj69arhTrXBAcSiGwLu1FiM2j2V` (commit `f0d7854`),
   canonical-pin rebuild `50d08be` and the final QA-fix build `8a3ab85`; live at
   <https://reforma-salon.vercel.app>

### Pages

| Route                   | Contents                                                                                                                |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `/`                     | Redirects to the visitor's preferred locale, falling back to `/ru`                                                      |
| `/{locale}`             | Home: hero, ticker, about, services, team, works, reviews, contacts and footer — `/{locale}/#about` etc. anchor targets |
| `/{locale}/…`           | Unknown paths render the localized 404 page                                                                             |
| `/robots.txt`           | Crawler rules and sitemap URL                                                                                           |
| `/sitemap.xml`          | Three localized home URLs with `hreflang` alternates                                                                    |
| `/manifest.webmanifest` | Web app manifest (name, theme colour, icons)                                                                            |
| `/icon.svg`             | Favicon / app icon                                                                                                      |
| `/og/reforma-og.jpg`    | Open Graph share image (1200×630)                                                                                       |

Sections carry stable anchor ids from `src/lib/site.ts`: `#hero`, `#about`,
`#services`, `#team`, `#works`, `#reviews`, `#contacts`. There is no secondary
route structure — this is intentionally a single-page site (ADR 0003).

### To-dos

- Confirm prices, service durations, hours, rating counts and master data with
  the salon; the current values are a November 2026 snapshot of public profiles
- Obtain the salon's written confirmation that the portfolio photography and
  client reviews may be published on the website
- Request Instagram content through the salon's own account; Instagram was not
  retrievable from this environment (login wall)
- Add real master portraits if the salon supplies them, and replace the
  typographic cards only after that
- Add a custom domain when the salon has one (canonical URLs follow
  `NEXT_PUBLIC_SITE_URL` on the next build)
- Run axe-core/Lighthouse and add visual-regression checks to CI; the pre-launch
  QA findings D1–D4 were fixed and re-verified (D5/D6 are documented accepted
  limitations) — see
  [docs/qa/2026-11-28-launch.md](docs/qa/2026-11-28-launch.md)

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
NEXT_DIST_DIR=.next-qa pnpm build && NEXT_DIST_DIR=.next-qa pnpm start -p 3103
```

### Check

```bash
pnpm check        # typecheck + lint + i18n parity + content contract + unit tests
pnpm typecheck    # tsc --noEmit
pnpm lint         # eslint .
pnpm check:i18n   # message parity across ru/be/en
pnpm check:content # content seed contract (61 services, 6 masters, 12 works, 8 reviews)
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
  fonts/             Cormorant Garamond italic WOFF2 (Latin + Cyrillic)
  images/works/      real salon work photography
  icon-512.png       PWA icon (the vector mark lives at src/app/icon.svg)
  og/                Open Graph share image (1200×630)
scripts/             i18n parity check
src/app/[locale]/    locale layout, home page, localized 404 and catch-all
src/app/             globals.css, app icons, manifest, robots, sitemap
src/components/
  layout/            SiteHeader (+ mobile menu), SiteFooter
  sections/          Hero, Ticker, About, Services, Specialists, Gallery,
                     Reviews, Contact (one folder + CSS Module each)
  ui/                Button, SectionHeading, Reveal, LocaleSwitcher, Logo,
                     Stars, Icons, RevealObserver
src/content/         typed salon data: salon, services, specialists, reviews,
                     gallery, images; locales/be.ts and locales/en.ts overrides
src/i18n/            routing, request config, navigation helpers
src/lib/             site constants, anchors, formatters, JSON-LD
src/styles/          tokens, fonts, base layer, shared component primitives
tests/               Vitest contract and formatting tests
docs/                specs, decisions, design, content, ops, qa
LICENSE              MIT licence for the code
```

## Content & language policy

The user-facing content is Russian, Belarusian and English; code, comments and
documentation are English. Russian is the source: `messages/ru.json` for
interface copy and the Russian seeds in `src/content/*.ts` for domain data.
Belarusian and English are complete adaptations — `messages/{be,en}.json` mirror
the Russian key tree exactly, and `src/content/locales/{be,en}.ts` translate
every service, master, review, review author name and gallery caption.
`pnpm check:i18n` and the Vitest content contract keep the three locales in
sync.

Brand handling: the wordmark is **Reforma** in all three languages (the Cyrillic
mixed-script spelling «Reформа» appears in directory listings but is not used as
the website wordmark). Product names — DIKIDI, ENDOSPHERES, Instagram — stay
untranslated. The address, phone and opening hours are formatted per locale from
`src/content/salon.ts`. See [docs/content/sources.md](docs/content/sources.md)
for provenance and [docs/specs/i18n.md](docs/specs/i18n.md) for the full locale
rules.

## Deployment

The site is live on Vercel at **<https://reforma-salon.vercel.app>**: project
`reforma-salon` (id `prj_t715xLpDXBN85zgz6pEkCq8bU7UP`, team
`kuzminklk-projects`), git-connected to `kuzminklk/reforma` with production
branch `main`. The first production deployment
`dpl_9hj69arhTrXBAcSiGwLu1FiM2j2V` is READY (commit `f0d7854`); it was rebuilt
from `50d08be` for the pinned canonical URL and then from `8a3ab85`, which
carries the post-QA fixes (localized review authors, About stats contrast,
Schema.org `ratingCount`/`reviewCount`, apple-touch-icon). Later pushes to
`main` rebuild production. Each locale is statically prerendered
(`generateStaticParams` over `ru`, `be`, `en`); there is no server function, no
database and no required environment variable. Settings use the Next.js defaults
detected by Vercel: build command `pnpm build`, install `pnpm install`, output
`.next`, Node.js 24.x. The only environment variable is the pinned
`NEXT_PUBLIC_SITE_URL=https://reforma-salon.vercel.app` (production + preview)
which fixes the canonical/hreflang/Open Graph/sitemap URLs. Adding a custom
domain later only needs the domain in the project plus an updated
`NEXT_PUBLIC_SITE_URL`. See the operation runbook
[docs/ops/vercel-deployment.md](docs/ops/vercel-deployment.md),
[ADR 0007](docs/decisions/0007-vercel-deployment.md) and the QA report in
[docs/qa](docs/qa) for the live verification.

Security headers are declared in `next.config.ts`: `X-Content-Type-Options`,
`Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`, plus immutable
caching for `/fonts/**` and weekly caching for `/images/**`.

## Credits

Design direction adapted from the **Silke — Premium Hair Salon Website** concept
(Behance/Contra, RenderForge Digital); see
[docs/design/brief.md](docs/design/brief.md) and
[docs/design/reference](docs/design/reference). Photography is the salon's own
work photography; no stock imagery is used. Typefaces: Manrope and Caveat from
Google Fonts, Cormorant Garamond from CatharsisFonts — all under the SIL Open
Font License 1.1. Maps links point to Google Maps; reviews and booking data come
from DIKIDI and public review aggregators. Built with DeepSeek Harness and an
Agent Team.

## License

The code is released under the MIT licence — see [LICENSE](LICENSE). Site copy
and photography belong to the Reforma salon: the portfolio photos are published
with the consent of the guests and must not be reused elsewhere without
permission. Third-party brand names (DIKIDI, ENDOSPHERES, Instagram) remain the
property of their owners.
