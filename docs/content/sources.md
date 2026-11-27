# Content sources and provenance

Status: complete (needs client confirmation)
Captured: 2026-11-27
Owner: Lead / content

This document records where every fact on the site comes from, what could not be
retrieved and what the salon still needs to confirm. The site content is a
snapshot of public sources, not a signed-off brand book.

## Capture summary

| Item           | Captured value                                                                                 |
| -------------- | ---------------------------------------------------------------------------------------------- |
| Salon name     | Reforma (wordmark used in all locales)                                                         |
| Address        | ул. Карла Маркса, 3, Волковыск, Беларусь                                                       |
| Phone          | +375 29 265-55-58 (`tel:+375292655558`)                                                        |
| Opening hours  | Mon–Fri 10:00–19:00, Sat 10:00–15:00, Sun closed                                               |
| Services       | 61 services in 5 categories, prices in BYN (see [services spec](../specs/services-pricing.md)) |
| Masters        | 6 specialists with role, bio, specialties, rating and review counts                            |
| Rating summary | 5.0 — 179 ratings, 81 reviews (DIKIDI)                                                         |
| Portfolio      | 12 published work photos in the repository; 17 JPEG files supplied                             |
| Reviews        | 8 published reviews: 6 from DIKIDI, 2 from Google                                              |
| Booking        | DIKIDI profile `reforma_salon_krasoty_1901941`                                                 |
| Instagram      | <https://www.instagram.com/reforma_salon/> (`@reforma_salon`)                                  |

## Sources

### DIKIDI — booking profile (primary source)

- URL: <https://dikidi.app/ru/profile/reforma_salon_krasoty_1901941/>
- Public booking profile of the salon: service catalogue with prices and
  durations, the six masters with their roles, ratings and review counts, the
  rating summary (5.0), the review count, the address, phone and opening hours,
  and the public review texts.
- The site links to it for booking and deep-links some master cards to their
  DIKIDI master pages.
- The numeric shop id `1901941` is embedded in the URL; the master booking
  paths come from the public profile and live in
  `src/content/specialists.ts`.

### Public review aggregators (Google / Yandex directories)

- Used to cross-check the address, phone, opening hours and the rating summary,
  and as the source of the two Google reviews included in the review list
  (author, date, text and service as published).
- Reviews included: 6 DIKIDI reviews with authors and ISO dates, 2 Google
  reviews (Светлана, Натка). Text is reproduced as published; only formatting
  was normalised.
- Review **author names** are stored in the Russian seeds and, since the
  post-QA fix, also translated in the per-locale overrides
  (`src/content/locales/{be,en}.ts`): EN uses transliterations and BE uses
  Belarusian forms. The earlier EN Cyrillic / BE Russian-form issue was defect
  D1 from the QA pass and is fixed. The salon should still confirm the preferred
  spelling/transliteration of names as part of the content sign-off.
- The rating shown on the page is the rounded 5.0 with the counts above; it is a
  moving target on the source platform.

### Instagram

- URL: <https://www.instagram.com/reforma_salon/>
- **Not directly retrievable from this environment:** Instagram requires a
  login; the profile content (bio, highlights, grid captions, reels) could not
  be read. Only the public profile URL and handle are used, as a contact link.
- Do not claim Instagram content, follower counts or posts that are not in the
  content modules.

### Photography

- The salon's own work photos were supplied in the repository
  (`public/images/works/`, 17 JPEG files). Twelve are curated into the
  portfolio; the hero and About collage reuse three of them.
- No stock photography is used. The gallery's consent note states that photos
  are published with the guests' consent; the salon must confirm this
  explicitly for the website (see open questions).

### Design reference

- The visual direction adapts the **Silke — Premium Hair Salon Website** concept
  (Behance/Contra, RenderForge Digital). Screenshots are kept in
  [`docs/design/reference/`](../design/reference/) for internal comparison; the
  site does not copy the reference's text or imagery.

## What could not be retrieved

- **Instagram content** — login wall (see above).
- **Master portraits** — no verified portrait photos exist; the design
  therefore uses typographic master cards (ADR 0004).
- **Full legal details** — no legal entity name, registration number or VAT
  information was available; the site shows only the public salon name.
- **Client consent for reviews and photos** — the data is published, but
  written permission to republish it on the salon's website has not been
  collected.
- **A complete service description per row** — DIKIDI lists names, prices and
  durations only; the site does not invent descriptions.
- **Live availability or seasonal schedules** — not part of the site.

## Needs client confirmation

The following values are a snapshot and must be confirmed by the salon before
launch and re-checked periodically:

1. **Prices** — all 61 rows, including which ones are "from" prices, the one
   free consultation and the 5 BYN add-ons. The page states November 2026.
2. **Service durations** — the reserved-slot minutes, especially ENDOSPHERES,
   where the slot is five minutes longer than the session name.
3. **Opening hours** — weekday/Saturday times, Sunday closure and holiday
   exceptions.
4. **Rating and counts** — 5.0 / 179 ratings / 81 reviews are platform values
   that change; the master-level ratings and counts also drift.
5. **Master data** — spellings, roles, specialties, bios and DIKIDI deep-link
   paths; the Belarusian and English name transliterations should be reviewed by
   the salon.
6. **Photography rights** — written confirmation that the 12 published photos
   may be used on the website, and that the people shown (including the
   children) consented to web publication.
7. **Review rights** — confirmation that the eight published reviews may be
   quoted on the site, and whether to show full author names or first names.
8. **Booking URL** — confirm that the public DIKIDI profile and the master deep
   links are the intended booking destination and remain stable.
9. **Brand wordmark** — the site uses the Latin «Reforma» in all locales; the
   salon's own directories use a mixed-script «Reформа». Confirm the preferred
   form (and whether a logo asset exists).
10. **Address format in English** — "3 Karla Marksa St., Volkovysk, Belarus" is
    a transliteration choice; confirm it matches the salon's preference.

## Update procedure

1. Re-capture the source pages; note the new capture date here.
2. Update the Russian seeds (`src/content/salon.ts`, `services.ts`,
   `specialists.ts`, `reviews.ts`, `gallery.ts`) and/or `messages/ru.json`.
3. Ask the translators to update `messages/{be,en}.json` and
   `src/content/locales/{be,en}.ts`; never machine-translate without review.
4. Run `pnpm check:i18n`, `pnpm check:content` and `pnpm test`.
5. Update this document and, if the data model changed, the relevant spec.
