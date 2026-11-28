# 0008 — v2 photography-led redesign with a rosewood signature

Status: accepted
Date: 2026-11-28

## Context

v1 shipped a competent warm-sand editorial page with typographic master cards
and a 12-photo portfolio drawn from the salon's supplied JPEGs. Reviewing it
alongside the Silke reference and the salon's own Instagram material exposed
three gaps:

1. The salon's real visual world — client portraits, work, team, rose-pink
   interior, signature script, five-year history — was largely absent.
2. The page had no signature colour; the warm sand + terracotta system was
   pleasant but generic for a beauty salon.
3. The motion and composition were restrained to the point of flatness: one
   ticker, one hero composition, no photographic chapters.

The salon's Instagram `@reforma_salon` is public and was captured on 2026-11-28
(~85 media items), giving a substantial set of real portraits, work, team,
interior and brand imagery. A small set of licensed Unsplash atmosphere photos
fills the remaining editorial mood slots.

## Decision

Rebuild the art direction as a photography-led editorial magazine with a
rosewood signature, keeping the same stack, content model and single-page
structure:

- **Photography first.** Real salon Instagram/DIKIDI material across hero,
  about, services, gallery, Instagram feed, promotions, contact and master work
  images, in arch/rounded frames with warm borders and deep warm shadows. A
  limited, credited Unsplash atmosphere set is allowed only as atmosphere —
  never captioned as the team, a client or a master's work. A final library of
  41 rendered assets lives in `public/images/v2/` (the unused atmosphere files
  were pruned).
- **Rosewood signature.** New `--rose-*` token ramp with `--accent:
var(--rose-600) #8e2f3c`; sand, cream and ink stay the base. Rose is used
  sparingly: script/italic accents, stamps, hovers, the scroll-progress rail and
  one rose promotion card.
- **Magazine composition.** New chapters FactStrip, Interlude, Instagram feed
  and Promotions; numbered sections 01–08; fact strip with count-up numbers;
  photography cards as the Services tablist; real work images on master cards;
  a 16-work filterable gallery with a thumbnail-rail lightbox; 10 real Instagram
  posts; refined reviews with one featured serif quote.
- **Deeper, honest motion.** Mask reveals, parallax media, count-up stats,
  marquees, a scroll-progress rail and a sticky booking pill — all disabled
  under `prefers-reduced-motion`.
- **Typography.** Cormorant Garamond (normal + italic) joins Manrope and Caveat
  through `next/font` for statements, quotes and big numbers; the v1 vendored
  `public/fonts/` files are removed.
- **Real facts.** Founded 2021, 5 years together, 1918 Instagram followers, 200
  posts, 179 DIKIDI ratings / 81 reviews, 61 services, transfer from 200 BYN,
  gift certificates — recorded in `salon.signature` and the content seeds.

## Consequences

- The page now looks like this salon, not a generic warm salon template; the
  photographic material is authentic and the rosewood signature is drawn from
  the salon's own walls and logo.
- Image weight and bookkeeping grow: the rendered asset library must be
  credited, resized and kept in sync with the content modules; the Lead owns
  `docs/content/image-credits.md`, and asset sanity is 41 files / 41 refs / 0
  missing / 0 unused.
- Stock atmosphere photos create a presentation risk: any stock image that is
  captioned as the team/client/master's work breaks trust and the brief. The v2
  QA found two such cases (Interlude caption/alt and two specialist cards) —
  they are tracked defects, not the intended policy.
- Motion primitives add client JavaScript; they are small, rAF-throttled and off
  under reduced motion, so the static page remains the baseline.
- Cormorant through `next/font` keeps fonts self-hosted with no runtime Google
  requests; the trade-off is a build-time font download (as before).
- The v1 palette ADR (0004) and the "no stock imagery" rule of ADR 0005 are
  superseded by this decision; ADR 0005's real-photography default and
  `next/image` pipeline remain in force.

## Alternatives considered

- **Keep v1 and add photography only** — would not fix the flat composition or
  the missing signature; the redesign brief explicitly asked for a
  magazine-like experience.
- **Full-bleed dark luxury salon site** — a different brand register (the salon
  is warm and unisex); rejected.
- **Use only Instagram material, no stock at all** — ideal, but the captured set
  lacks some editorial mood shots (dark beauty portrait, salon interior,
  massage/atmosphere); the licensed Unsplash set covers those gaps with credits.
- **A CMS for the gallery/Instagram feed** — unnecessary for a single page; the
  typed content modules stay the source of truth.

Related: [v2 brief](../design/redesign-v2.md),
[visual language](../design/visual-language.md),
[typography](../design/typography.md),
[content sources](../content/sources.md),
[image credits](../content/image-credits.md),
[v2 QA report](../qa/2026-11-28-v2-redesign.md).
