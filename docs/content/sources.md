# Content sources and provenance

Status: complete (needs client confirmation)
Captured: 2026-11-27 (salon profile and reviews) · 2026-11-28 (Instagram)
Owner: Lead / content

This document records where every fact on the site comes from, what could not be
retrieved and what the salon still needs to confirm. The site content is a
snapshot of public sources, not a signed-off brand book.

## Capture summary (v2)

| Item            | Captured value                                                                         |
| --------------- | -------------------------------------------------------------------------------------- |
| Salon name      | Reforma (wordmark used in all locales); directories show a mixed-script «Reформа»      |
| Address         | ул. Карла Маркса, 3, Волковыск, Беларусь                                               |
| Phone           | +375 29 265-55-58 (`tel:+375292655558`)                                                |
| Opening hours   | Mon–Fri 10:00–19:00, Sat 10:00–15:00, Sun closed                                       |
| Founded / years | 2021 / 5 years together (March 2026 anniversary post)                                  |
| Services        | 61 priced services in 5 categories (see [services spec](../specs/services-pricing.md)) |
| Additional work | Brows & lashes, cosmetology (unpriced; from the Instagram bio)                         |
| Masters         | 6 specialists with role, bio, specialties, rating, review counts and a real work image |
| Rating summary  | 5.0 — 179 ratings, 81 reviews (DIKIDI)                                                 |
| Instagram       | 1918 followers, 200 posts; 10 posts curated into the feed                              |
| Portfolio       | 16 published works (salon Instagram + 2 legacy DIKIDI photos)                          |
| Reviews         | 8 published reviews: 6 DIKIDI, 2 Google                                                |
| Promotions      | Free taxi transfer for bookings from 200 BYN; gift certificates                        |
| Booking         | DIKIDI profile `reforma_salon_krasoty_1901941`                                         |
| Photography     | 41 assets in `public/images/v2/`; credits in [image credits](image-credits.md)         |

## Sources

### DIKIDI — booking profile (primary source)

- URL: <https://dikidi.app/ru/profile/reforma_salon_krasoty_1901941/>
- Public booking profile of the salon: the 61-service price catalogue with
  prices and durations, the six masters with roles, ratings and review counts,
  the rating summary (5.0 / 179 ratings / 81 reviews), the address, phone and
  opening hours, the public review texts and the legacy work-gallery photos.
- The site links to it for booking and deep-links each master card to their
  DIKIDI master page. A short link (`https://dikidi.ru/1901941`) is stored in
  `salon.bookingShortUrl` but the UI uses the `dikidi.app` profile URL.
- The numeric shop id `1901941` is embedded in the URL; the master booking
  paths live in `src/content/specialists.ts`.

### Public review aggregators (Google / Yandex directories)

- Used to cross-check the address, phone, hours and rating summary, and as the
  source of the two Google reviews included in the list (Светлана, Натка).
- The rating on the page is the rounded 5.0 with the counts above; it is a moving
  target on the source platform.
- Review **author names** are stored in the Russian seeds and translated in the
  per-locale overrides (`src/content/locales/{be,en}.ts`): EN transliterations,
  BE Belarusian forms. The salon should still confirm the preferred spelling.

### Instagram — @reforma_salon (v2 source)

- URL: <https://www.instagram.com/reforma_salon/> (captured 2026-11-28)
- The v2 redesign is built on the salon's real Instagram material. The capture
  session covered the profile grid, reels and highlights: the raw import
  manifest contains ~85 media items. From it, **10 posts** were curated into
  `src/content/instagram.ts` (each with image, likes, ISO date, caption and
  permalink) and the final **41-image library** in `public/images/v2/` was
  downloaded, resized and committed (35 Instagram assets, 3 licensed Unsplash
  atmosphere photos, the salon avatar and 2 DIKIDI barber photos). The unused
  atmosphere exports were pruned in commit `53eb82a`. The original import
  manifest with full captions and likes is kept outside the repository.
- Instagram is a link target only in the UI (feed, gallery CTA, contact); no
  Instagram embed, script or CDN hotlink is used.
- **Do not invent Instagram content.** Every post shown exists in
  `instagram.ts` with its real permalink and likes; the follower/post counts
  (1918 / 200) come from the profile capture.

### Photography and the Unsplash atmosphere set

- The salon's own photography (Instagram + DIKIDI) is the default for the hero,
  about, services, gallery, Instagram feed, promotions, contact and master work
  images.
- A small set of licensed **Unsplash atmosphere photographs** fills the
  editorial mood slots (hero detail, About portrait export, editorial set,
  services massage category card). They are free for commercial use under the
  Unsplash License and are credited in
  [`image-credits.md`](image-credits.md); the site never presents them as a
  client or master.
- `docs/content/image-credits.md` is the canonical credit table (Lead-owned).
  The gallery consent note states that guest photos are published with consent;
  the salon must confirm this for the website (see open questions).
- Two legacy men's haircut photos in the portfolio come from the public DIKIDI
  work gallery.

### Design reference

- The v2 art direction adapts the **Silke — Premium Hair Salon Website** concept
  (Behance/Contra, RenderForge Digital). Reference screenshots and the v2 hero
  mock are in [`docs/design/reference/`](../design/reference/); the site does not
  copy the reference's text or imagery.
- The Lead-owned v2 brief is
  [`docs/design/redesign-v2.md`](../design/redesign-v2.md).

## What could not be retrieved

- **Full Instagram archive** — only public grid/reel data was captured; stories,
  archived posts and DMs are not available.
- **Verified master portraits** — the design uses each master's real work image,
  not a portrait claimed to be that person.
- **Full legal details** — no legal entity name, registration number or VAT
  information; the site shows only the public salon name.
- **Client consent for reviews and photos** — the material is published, but
  written permission to republish it on the salon's website has not been
  collected.
- **Prices for the two additional directions** (brows, cosmetology) — Instagram
  lists the services but no price list; the site explicitly sends guests to the
  administrator/Instagram.
- **Live availability or seasonal schedules** — not part of the site.

## Needs client confirmation

The following values are a snapshot and must be confirmed by the salon before
launch and re-checked periodically:

1. **Prices** — all 61 rows, including which are "from" prices, the free
   consultation and the 5 BYN add-ons. The page states November 2026.
2. **Service durations** — the reserved-slot minutes (especially ENDOSPHERES,
   where the slot is longer than the session name).
3. **Opening hours** — weekday/Saturday times, Sunday closure and holiday
   exceptions.
4. **Rating and counts** — 5.0 / 179 ratings / 81 reviews, per-master ratings and
   review counts, and the Instagram 1918 followers / 200 posts (all moving
   targets).
5. **Master data** — spellings, roles, specialties, bios, work images and DIKIDI
   deep links; EN/BE name transliterations.
6. **Photography rights** — written confirmation for the 16 portfolio photos and
   10 Instagram posts, including guest/child consent, and for the Unsplash
   atmosphere set as configured in `image-credits.md`.
7. **Review rights** — confirmation that the eight reviews may be quoted and
   whether full names or first names should be shown.
8. **Signature facts** — founded 2021, 5 years together, transfer from 200 BYN,
   gift certificates, 61 services.
9. **Instagram mapping** — that each curated post's image/caption/likes pair is
   correct and current.
10. **Booking URL** — that the DIKIDI profile and master deep links are the
    intended destination and remain stable.
11. **Brand wordmark** — Latin «Reforma» wording and the mixed-script «Reформа»
    in the RU About statement (a quoted historical spelling).
12. **Address format in English** — "3 Karla Marksa St., Volkovysk, Belarus".

## Update procedure

1. Re-capture the source pages (DIKIDI, Instagram) and note the new date here.
2. Update the Russian seeds (`src/content/salon.ts`, `services.ts`,
   `specialists.ts`, `reviews.ts`, `gallery.ts`, `instagram.ts`,
   `promotions.ts`, `images.ts`) and/or `messages/ru.json`.
3. Add or replace images under `public/images/v2/`, update the refs and
   `docs/content/image-credits.md` together.
4. Ask the translators to update `messages/{be,en}.json` and
   `src/content/locales/{be,en}.ts`; never machine-translate without review.
5. Run `pnpm check:i18n`, `pnpm check:content` and `pnpm test`.
6. Update this document, the relevant spec and (if the data model changed) the
   QA report.
