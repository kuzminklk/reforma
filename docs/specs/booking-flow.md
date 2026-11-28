# Booking flow and contact channels

Status: implemented (v2 — QA-verified 2026-11-28)
Owner: Lead
Related:
[ADR 0006](../decisions/0006-no-runtime-dependencies.md) |
[services pricing](services-pricing.md) | [content sources](../content/sources.md)

## Problem

Guests need to book an appointment with the least friction possible from a
phone. The salon already runs its schedule and prices in DIKIDI — its public
booking system — and answers the phone during opening hours. Building a second
booking system, a form or a CRM inside this site would duplicate the operational
tool, add personal-data storage and require maintenance the salon did not ask
for. The site therefore hands every booking intent to DIKIDI and every other
contact intent to the phone, maps or Instagram.

## Behaviour

### Primary conversion: DIKIDI

1. The main CTA in the header, hero, contact card and footer points to the
   salon's public DIKIDI profile:
   `https://dikidi.app/{ru|en}/profile/reforma_salon_krasoty_1901941/`.
2. `getBookingUrl(locale)` in `src/content/salon.ts` builds the URL. Russian and
   Belarusian use the Russian DIKIDI interface (`/ru/`); English uses `/en/`.
   DIKIDI has no Belarusian locale, so `/be/` must never be constructed.
3. Master cards additionally deep-link to a specific master through
   `getMasterBookingUrl(locale, bookingPath)`: the seed `bookingPath` is a
   DIKIDI path such as `/ru/profile/1901941/master/4112518`, and the English
   locale swaps the `/ru/` segment for `/en/`. The final href must be the
   absolute `https://dikidi.app` URL — never a relative link on the local
   domain.
4. Every DIKIDI link opens in a new tab and carries
   `rel="noopener noreferrer"`. It is a plain anchor (`<a>`), not a form, so it
   is keyboard and screen-reader friendly out of the box.
5. The site does not know about appointments: no availability, no calendar, no
   price calculation and no confirmation page exists on the website.

### Promotions, transfer and the sticky pill (v2)

12. The Promotions chapter (`#promotions`, numbered `07`) shows the two
    signature offers: the free taxi transfer for bookings from 200 BYN (CTA →
    the DIKIDI profile) and the gift certificate (CTA → the salon's Instagram
    DM/profile). The Contact chapter repeats both as short perks.
13. A sticky booking pill appears once the visitor scrolls past the hero and
    hides while the contact block is in view or when it would cover another
    booking/Instagram CTA; it leaves the tab order when hidden. It always links
    to the DIKIDI profile in a new tab.
14. The Instagram feed links to the real `@reforma_salon` posts and the profile;
    this is the only social channel.

### Other contact channels

6. Phone: `tel:+375292655558` (`+375 29 265-55-58` in `common.phone`), visible
   in the header top strip, the contact section and the footer.
7. Address: ул. Карла Маркса, 3, Волковыск — localized per locale through
   `getAddressParts(locale)`; «Открыть на карте» links to Google Maps search
   (`salon.mapUrl`).
8. Opening hours: Monday–Friday 10:00–19:00, Saturday 10:00–15:00, Sunday
   closed. `salon.hours` is the data source; the contact section renders the
   full week with day names from `common.days` and marks the closed day with
   `common.closed`.
9. Instagram: `https://www.instagram.com/reforma_salon/` (`@reforma_salon`),
   linked from the header/mobile menu, contact section and footer.
10. All external links follow the same new-tab/`rel` rule. Phone and map links
    may open in the same tab (the default for `tel:` and maps is acceptable);
    the important contract is that no link 404s and none points to the site
    itself with a malformed path.
11. No cookies, no analytics, no storage and no requests to third parties are
    made by the page itself. The site does not embed DIKIDI, Google Maps or
    Instagram widgets — only links.

## Data sources

| Fact                           | Source                                                      |
| ------------------------------ | ----------------------------------------------------------- |
| Booking URLs, shop id          | `src/content/salon.ts` (`dikidiShopId`, `getBookingUrl`)    |
| Master deep links              | `src/content/specialists.ts` (`bookingPath`)                |
| Phone, address, hours, socials | `src/content/salon.ts`                                      |
| Display labels                 | `messages/*.json`: `common.*`, `contact.*`, `a11y.external` |

## Acceptance criteria

- [x] Every "book" CTA links to `https://dikidi.app/...` in a new tab and is
      reachable by keyboard.
- [x] `/be/` resolves to the Russian DIKIDI interface; `/en/` to the English
      one.
- [x] Master card links resolve to a `dikidi.app` master URL or the profile
      fallback — never to a relative path on the site.
- [x] `tel:` link uses the full international number.
- [x] The map link searches the correct address.
- [x] Instagram links to the verified public profile.
- [x] The full weekly hours render in all locales, with Sunday marked closed.
- [x] No form, cookie, storage or third-party script is added.
- [x] External links carry `rel="noopener noreferrer"`.

## Out of scope

- Native booking, schedule display or availability checks.
- Online payment, deposits or gift certificates.
- A contact form, mailing list or live chat.
- A back end of any kind.

## Verification

Inspect the built HTML for every `href` in the page:

```bash
curl -s http://localhost:3103/ru | grep -oE 'href="[^"]+"' | sort -u
```

2026-11-28 v2 results (all locales): the DIKIDI profile, the six DIKIDI master
deep links, the ten Instagram post permalinks, Instagram and Google Maps returned
HTTP 200 when checked; every booking link is an absolute `https://dikidi.app/...`
URL opened with `rel="noopener noreferrer"`; `/be` resolves to the `/ru/` DIKIDI
interface and `/en` to `/en/`; `tel:+375292655558` is present; the full weekly
hours render with Sunday marked closed; the sticky pill appears past the hero,
is removed from the tab order when hidden and is hidden over the contact
chapter; no cookie is set and the page makes no third-party requests. There are
19 external links per locale in total. Evidence:
[docs/qa/2026-11-28-v2-redesign.md](../qa/2026-11-28-v2-redesign.md).
