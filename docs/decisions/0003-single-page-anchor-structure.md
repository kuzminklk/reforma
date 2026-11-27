# 0003 — Single-page anchor structure

Status: accepted
Date: 2026-11-28

## Context

The salon's public data is compact: a 61-row price list in five categories, six
master cards, twelve portfolio photos, eight reviews and contact details. The
visitor's job is to scan quickly — what the salon does, what it costs, who works
there, what the results look like, how to book — and then leave the site for
DIKIDI. There is no long-form editorial content, no case studies and no blog.

## Decision

Serve exactly one page per locale (`/{locale}`) with seven stable anchor
targets — `#hero`, `#about`, `#services`, `#team`, `#works`, `#reviews`,
`#contacts` — plus a fixed header and footer whose navigation scrolls within the
page. Do not add secondary routes for services, masters, works, reviews or
legal information. The only additional routes are non-page resources:
localized 404, `robots.txt`, `sitemap.xml`, `manifest.webmanifest`, the icon and
the Open Graph image.

## Consequences

- The visitor gets the whole story in one scroll; navigation never leaves the
  page and back/forward behaviour is trivial.
- One strong, fast-indexed page with `BeautySalon` JSON-LD, a three-URL sitemap
  and `hreflang` alternates; easier to keep three locales consistent.
- No per-service landing pages for long-tail search; the salon's local SEO
  relies on the single page plus the DIKIDI profile and directory listings.
- All content weight sits on one page: 61 services are split across tabs (only
  the active category is rendered), gallery images are lazy-loaded and the page
  is statically prerendered.
- Adding e.g. a promotions page later is a deliberate structural change and
  needs a new ADR (and localized routes, sitemap entries, metadata and QA).

## Alternatives considered

- **Multi-page site (services hub + detail pages)** — better per-service SEO,
  but the public data has no long descriptions per service; pages would be
  thin, and the maintenance cost in three locales is high for a salon.
- **Single page without locale prefixes** — simpler URLs, but loses
  self-referential `hreflang`, per-locale canonical URLs and clean SEO across
  languages.
- **Hash-only sub-navigation inside a multi-page layout** — would combine the
  costs of both approaches without a clear benefit.

Related: [site structure spec](../specs/site-structure.md),
[ADR 0001](0001-nextjs-app-router-next-intl.md),
[ADR 0007](0007-vercel-deployment.md).
