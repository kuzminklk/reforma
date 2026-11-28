# 0005 — Real salon photography, optimised by Next

Status: superseded by [0008](0008-v2-photography-led-redesign.md) (stock atmosphere exception)
Date: 2026-11-28

## Context

A beauty salon site is judged by its work photos. The team has a set of real
photographs of the salon's work — haircuts, colouring, barbering, nails, a
children's haircut — supplied as JPEGs in `public/images/works/` (17 files, 960
px to 1280 px on the long edge). There are no portraits of the masters, no
licensed stock imagery and no external CDN. The site must stay fast on mobile
networks.

## Decision

Ship only the salon's own photography. Twelve files are curated into the
portfolio (`src/content/gallery.ts`) with stable ids, categories, intrinsic
`width`/`height` and Russian alt/caption seeds; the hero uses `work-16.jpg` and
the About collage uses `work-06.jpg` and `work-09.jpg`. Render every image
through `next/image` with the recorded dimensions, explicit `sizes` and lazy
loading below the fold (the hero is the only `priority` image). `sharp` is the
optimisation backend; `next.config.ts` negotiates AVIF/WebP and defines the
responsive `deviceSizes`/`imageSizes`. Do not add stock images, do not hotlink
CDNs and do not claim content that is not in the content modules. The gallery
carries the consent note stating that photos are published with the guests'
consent; the salon must confirm publication rights (see
[content sources](../content/sources.md)).

> Superseded in part: v2 keeps the real-photography default and the
> `next/image` pipeline, but allows a limited, credited set of licensed Unsplash
> atmosphere photographs. Stock photos must never be captioned as the team, a
> client or a master's work. See [0008](0008-v2-photography-led-redesign.md).

## Consequences

- Honest, brand-specific imagery with no licensing risk.
- The Next.js image pipeline produces responsive AVIF/WebP and prevents layout
  shift via intrinsic dimensions.
- The source JPEGs are committed; they are not huge (0.09–0.33 MB each), and the
  optimised variants are generated on demand and cached at the edge.
- Image quality and cropping are what they are: several originals are
  square-ish phone photos, so the grid uses varied spans rather than a uniform
  crop. Regenerating or replacing photos means updating `width`/`height` in
  `gallery.ts` (and the hero/About refs) so the ratio stays correct.
- Five files in `public/images/works/` are currently unused spares; keeping them
  is deliberate until the final selection, but unreferenced files should not
  grow without bound.
- No Instagram content is copied: the profile is behind a login wall from this
  environment.

## Alternatives considered

- **Remote image CDN / Unsplash** — off-brand, licensing questions and an
  external dependency; explicitly rejected by the brief.
- **Unoptimised `<img>` tags** — simpler, but loses AVIF/WebP, responsive
  `srcset` and layout-shift protection.
- **Cloudinary/imgix-style transformation service** — a new dependency and
  privacy surface for a page with 17 photos; not justified.

Related: [portfolio spec](../specs/portfolio-gallery.md),
[visual language](../design/visual-language.md),
[ADR 0006](0006-no-runtime-dependencies.md).
