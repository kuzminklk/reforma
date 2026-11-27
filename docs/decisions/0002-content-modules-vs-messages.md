# 0002 — Typed content modules vs message catalogues

Status: accepted
Date: 2026-11-28

## Context

The site carries two different shapes of content:

1. **Interface copy** — headings, labels, leads, CTAs, notes and ARIA labels.
   Short strings, written for a specific place in the UI, translated 1:1.
2. **Domain data** — 61 services with prices and durations, 5 categories, 6
   masters with ratings and booking paths, 8 reviews with ISO dates and
   sources, 12 gallery items with image paths and pixel dimensions.

Putting everything in `messages/*.json` would force translators to edit
steel-threaded data structures (prices, dates, IDs) and would make the 61
service names impossible to type-check. Putting interface copy in TS modules
would lose ICU message support, bypass next-intl and break the i18n parity
check.

## Decision

Keep both, with a strict split:

- **Message catalogues** (`messages/{ru,be,en}.json`) hold every UI string,
  accessed through `getTranslations`/`useTranslations` or `t.raw()` for arrays.
  `ru.json` is the source; `be` and `en` mirror its tree exactly.
- **Content modules** (`src/content/*.ts`) hold domain records and
  language-independent facts. Russian source text lives in the seeds
  (`services.ts`, `specialists.ts`, `reviews.ts`, `gallery.ts`); translated text
  lives in `src/content/locales/{be,en}.ts` as value overrides keyed by stable
  record id. Prices, durations, ISO dates, image paths, dimensions, categories
  and booking paths are never translated.
- Components read domain data from the getters in `src/content/index.ts`
  (`getServiceCategories`, `getSpecialists`, `getReviews`, `getGallery`) with the
  active locale, and UI copy from the message namespaces.

## Consequences

- The catalogue shape is type-checked; a missing translation is a compile-time
  or test-time failure, not a runtime blank.
- Translators work in two predictable places: the JSON catalogue and the locale
  content file.
- Parity must be enforced twice: `pnpm check:i18n` for the catalogues and
  `tests/content.test.ts` for the content seeds.
- Adding a service, master, review or photo means editing the seed and the two
  locale files; that friction is intentional because it keeps ids and facts
  stable.
- The split is documented per field in the specs; when in doubt, user-facing
  prose goes into the catalogue and a record goes into the content module.

## Alternatives considered

- **Everything in message catalogues** — one translation surface, but prices,
  durations and image dimensions would live as "strings", losing types and
  inviting copy drift; `t.raw()` would need runtime shape validation.
- **Everything in content modules** — a single data layer, but loses ICU
  plurals, the next-intl fallback and the parity tooling; translators would edit
  TypeScript.
- **Headless CMS** — unnecessary operational overhead for one salon page with a
  stable, small data set.

Related: [i18n spec](../specs/i18n.md),
[services spec](../specs/services-pricing.md),
[ADR 0003](0003-single-page-anchor-structure.md).
