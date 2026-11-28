# Services catalogue and pricing (v2)

Status: implemented (v2 — QA-verified 2026-11-28)
Owner: Lead / builder
Related:
[booking flow](booking-flow.md) |
[content sources](../content/sources.md) |
[ADR 0002](../decisions/0002-content-modules-vs-messages.md)

## Problem

The price list is the core of the page: guests compare services and prices
before they book. It must show the full, real catalogue — not a curated
selection — in three languages, on a phone, without drowning the visitor in 61
rows at once. v2 turns the category switch into a row of photography cards that
double as the ARIA tablist, and adds the salon's unpriced directions (brows &
lashes, cosmetology) and the transfer offer.

## Data model

`src/content/services.ts` is the Russian source of the priced catalogue:

```ts
interface ServiceSeed {
  id: string; // stable id, e.g. "hair-01"
  category: ServiceCategoryId; // hair | coloring | nails | massage | endospheres
  name: string; // Russian source name
  price: number; // whole BYN, 0 for free services
  priceFrom: boolean; // shows the "from" prefix
  free: boolean; // renders «Бесплатно» / "Free"
  durationMin: number | null; // reserved slot in minutes
}
```

`additionalServices` (brows & lashes, cosmetology) carries `title`, `lead`,
`image` and intrinsic dimensions but no prices — the spec says the
administrator confirms price/time. `getServiceCategories(locale)` and
`getAdditionalServices(locale)` merge the seeds with
`src/content/locales/{be,en}.ts`. `tests/content.test.ts` asserts 61 unique
services, five categories, non-negative prices, positive durations, two
additional services and complete localization.

## Catalogue

61 services in five categories. Counts and displayed price ranges from the
November 2026 snapshot (many rows are "from" prices — the master confirms the
final amount after a consultation):

| Category id   | Services | Price range, BYN     | Duration range, min |
| ------------- | -------: | -------------------- | ------------------: |
| `hair`        |       12 | 20–70                |               15–90 |
| `coloring`    |       15 | 0 (free consult)–380 |              30–480 |
| `nails`       |        7 | 5–60                 |              20–180 |
| `massage`     |       19 | 25–80                |               20–60 |
| `endospheres` |        8 | 40–100               |              35–100 |
| **Total**     |   **61** |                      |                     |

Rows worth knowing about:

- `coloring-01` «Консультация стилиста-колориста» is the only free service
  (`price: 0`, `free: true`) and renders as «Бесплатно» / "Free".
- `nails-04` and `nails-07` are 5 BYN single add-ons, not full appointments.
- The ENDOSPHERES sessions are named by session length (30–90 minutes) but
  reserve extra change-over time: 35 / 45 / 55 / 65 / 75 / 85 / 100 minutes.
- The min price shown on each category card is the lowest paid price in that
  category (free services excluded); ENDOSPHERES shows «от 40 BYN».

## Behaviour

1. The services chapter opens with the numbered `02` heading, a serif-italic
   rose accent word, lead and a `61 услуга` aside.
2. Five photography cards form the `role="tablist"` — each card is a tab button
   with its image, index, title, lead, localized service-count plural and
   `from` price. Only the active category's rows are mounted; every tab keeps an
   `aria-controls` target that exists.
3. Keyboard: `←`/`→`/`↑`/`↓` move the selection (roving `tabindex`), Home/End
   jump to the first/last tab; clicking a card selects it.
4. The active panel is a soft card with the category title, its serif lead and
   the price list: index, name, duration (`formatDuration`), leader line and the
   price (`formatPriceValue` + `common.from`, `common.currency`, `common.free`).
   Each row is a whole-row external link to the DIKIDI profile (`new tab`,
   `rel="noopener noreferrer"`, visually-hidden “Записаться, откроется на другом
   сайте”).
5. The “И ещё” strip below the price list shows the two unpriced directions as
   photo cards linking to the salon's Instagram, plus a rose transfer card
   (“Трансфер в подарок”, from 200 BYN).
6. The chapter closes with both notes (`services.note`,
   `services.priceNote`), the “Все услуги и цены” DIKIDI link and the booking
   CTA.
7. Prices are whole BYN; durations use localized unit labels (`мин` / `хв` /
   `min`, `ч` / `г` / `h`).
8. On mobile the tab cards scroll horizontally inside the chapter (no page-level
   overflow); rows stay legible at 360 px.

## Content

| namespace                                                  | What it holds                                                                                            |
| ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `services.*`                                               | label, title, lead, script accent, notes, tab labels, count plural, extra-title/lead/CTA, transfer badge |
| `common.from/free/currency/minUnit/hourUnit/servicesCount` | formatting words and proof points                                                                        |
| `src/content/services.ts`                                  | the Russian catalogue + additional services                                                              |
| `src/content/locales/*.ts`                                 | translated service names, category titles/leads, additional service titles/leads                         |

## Acceptance criteria

- [x] All 61 services render somewhere in the page across the five tabs.
- [x] Counts per category match the seed (12/15/7/19/8) and the DOM (verified:
      12, 15, 7, 19, 8 rows).
- [x] Prices render in BYN with the correct prefix/free handling.
- [x] Durations render through `formatDuration` with localized units.
- [x] Tab switching works by mouse and keyboard and announces the active tab.
- [x] The two unpriced directions render with Instagram CTAs and the transfer
      badge shows the 200 BYN threshold.
- [x] Category leads and both notes are visible and translated in all three
      locales.
- [x] Every service row links to the DIKIDI profile in a new tab.
- [x] No horizontal overflow at 360 px.

## Out of scope

- An online price calculator or estimate range.
- Ordering, carts, gift certificates or payment.
- Per-service deep links into DIKIDI.

## Verification

`pnpm check:content` and `pnpm test` validate the catalogue contract; the
rendered DOM was checked in the 2026-11-28 v2 QA pass on all three locales
(61 rows, five tabs, ArrowRight navigation, DIKIDI links) — see
[docs/qa/2026-11-28-v2-redesign.md](../qa/2026-11-28-v2-redesign.md).
