# Services catalogue and pricing

Status: implemented (QA-verified 2026-11-28)
Owner: Lead / builder
Related:
[booking flow](booking-flow.md) |
[content sources](../content/sources.md) |
[ADR 0002](../decisions/0002-content-modules-vs-messages.md)

## Problem

The price list is the core of the page: guests compare services and prices
before they book. It must show the full, real catalogue — not a curated
selection — in three languages, on a phone, without drowning the visitor in 61
rows at once.

## Data model

`src/content/services.ts` is the Russian source of the catalogue:

```ts
interface ServiceSeed {
  id: string; // stable id, e.g. "hair-01"
  category: ServiceCategoryId; // hair | coloring | nails | massage | endospheres
  name: string; // Russian source name
  price: number; // whole BYN, 0 for free services
  priceFrom: boolean; // shows the "from" prefix
  free: boolean; // renders «Бесплатно» / "Free" instead of a price
  durationMin: number | null; // reserved slot in minutes
}
```

Each category in `serviceCategories` has a title and a one-sentence lead. The
`getServiceCategories(locale)` getter in `src/content/index.ts` merges the seeds
with the per-locale overrides in `src/content/locales/{be,en}.ts` for the active
locale. `tests/content.test.ts` asserts 61 unique services, five categories,
non-negative prices, positive durations and complete localization.

## Catalogue

61 services in five categories. Counts and displayed price ranges from the
November 2026 snapshot (many rows are "from" prices — the master confirms the
final amount after a consultation):

| Category id   | Messages key   | Services | Price range, BYN     | Duration range, min |
| ------------- | -------------- | -------: | -------------------- | ------------------: |
| `hair`        | `services` tab |       12 | 20–70                |               15–90 |
| `coloring`    | `services` tab |       15 | 0 (free consult)–380 |              30–480 |
| `nails`       | `services` tab |        7 | 5–60                 |              20–180 |
| `massage`     | `services` tab |       19 | 25–80                |               20–60 |
| `endospheres` | `services` tab |        8 | 40–100               |              35–100 |
| **Total**     |                |   **61** |                      |                     |

Rows worth knowing about:

- `coloring-01` «Консультация стилиста-колориста» is the only free service
  (`price: 0`, `free: true`) and renders as «Бесплатно» / "Free".
- `nails-04` and `nails-07` are 5 BYN single add-ons (one nail correction,
  design/french/foil), not full appointments.
- The ENDOSPHERES sessions are named by the session length (30–90 minutes) but
  their `durationMin` reserves extra change-over time: 35 / 45 / 55 / 65 / 75 /
  85 / 100 minutes for the 30/40/50/60/70/80/90 sessions. This difference is
  intentional: `durationMin` is the reserved slot, not a restatement of the name.
- `formatDuration` returns an empty string for `null`/`0` durations, so a
  service without a known duration renders without a duration column value.

## Behaviour

1. The services section has a `SectionHeading` with the catalogue label, title
   and lead, plus a handwritten script accent.
2. Five category tabs in seed order (Волосы, Окрашивание, Ногти, Массаж,
   ENDOSPHERES). Tabs use `aria-selected`/`aria-controls`, arrow-key navigation
   and Home/End support, and the active category's lead is shown above its list.
3. The active category renders all of its services as an editorial price list:
   name — duration — price. The duration uses the localized unit labels from
   `common.minUnit` / `common.hourUnit`; prices use `formatPriceValue` and the
   `common.currency` code (`BYN`), with `common.from` in front when
   `priceFrom` is true and `common.free` for free rows.
4. Clicking a service row opens the salon's DIKIDI booking page in a new tab
   (whole-row link; keyboard reachable). There is no per-service deep link in
   DIKIDI — the booking page is the entry point and the service is chosen there.
5. The section shows the price note (`services.note`), the master-confirmation
   note (`services.priceNote`) and the booking CTA (`services.bookLabel` /
   `common.book`).
6. On mobile, tabs scroll horizontally inside the section (no page-level
   horizontal overflow); rows stay legible at 360 px.
7. All 61 services are always reachable, but only the active category's rows are
   rendered in the DOM at a time; switching tabs is client-side and does not
   change the URL.
8. Prices are not formatted with fractional digits — the current catalogue is
   whole BYN.
9. Each tab label carries its service count (12, 15, 7, 19, 8); the counts are
   hidden from assistive technology because the panel content conveys them, and
   the tablist has an accessible name (`services.tabsLabel`).
10. The section footer repeats the price note, the "final price confirmed by the
    master" note, a link to the full DIKIDI catalogue (`services.allServices`)
    and a booking CTA; all DIKIDI links open in a new tab with
    `rel="noopener noreferrer"`.

Verified in the 2026-11-28 QA pass on all three locales: 61 rows total
(12/15/7/19/8 per tab), localized duration units and prices (`от` / `ад` /
"from", «Бесплатно» / «Бясплатна» / "Free"), five tabs, click and ArrowRight
navigation, 22 DIKIDI booking links on the page — see
[docs/qa/2026-11-28-launch.md](../qa/2026-11-28-launch.md).

## Content

| namespace                                                                            | What it holds                                        |
| ------------------------------------------------------------------------------------ | ---------------------------------------------------- |
| `services.*`                                                                         | label, title, lead, script accent, notes, CTA labels |
| `common.from`, `common.free`, `common.currency`, `common.minUnit`, `common.hourUnit` | price/duration formatting words                      |
| `common.servicesCount`                                                               | «61 услуга» proof point used by the About stats      |
| `services.tabsLabel`                                                                 | accessible name for the tabs group                   |
| `src/content/services.ts`                                                            | the Russian catalogue (source)                       |
| `src/content/locales/*.ts`                                                           | translated service names, category titles and leads  |

## Acceptance criteria

- [x] All 61 services render somewhere in the page across the five tabs.
- [x] Counts per category match the seed (12/15/7/19/8).
- [x] Prices render in BYN with the correct prefix/free handling.
- [x] Durations render through `formatDuration` with localized units.
- [x] Tab switching works by mouse and keyboard and announces the active tab.
- [x] Category leads and the two notes are visible and translated in all three
      locales.
- [x] Every booking link points to the DIKIDI profile in a new tab.
- [x] No horizontal overflow at 360 px.

## Out of scope

- An online price calculator or estimate range.
- Ordering, carts, gift certificates or payment.
- Per-service deep links into DIKIDI.
- Price changes without a client confirmation (see
  [content sources](../content/sources.md)).

## Verification

`pnpm check:content` and `pnpm test` validate the catalogue contract; the
rendered HTML is checked in [docs/qa](../qa) with per-locale screenshots of the
services section and a keyboard pass over the tabs.
