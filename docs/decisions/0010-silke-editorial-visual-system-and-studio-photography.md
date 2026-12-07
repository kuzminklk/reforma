# 0010 — Silke-inspired editorial visual system and studio photography

Status: accepted
Date: 2026-12-07

## Context

Following the aerial cleanup in [ADR 0009](0009-aerial-editorial-refinement.md), the client shared the Silke Hair Salon aesthetic direction (`docs/design/reference/silke-reference-*.jpg`) and requested a lighter, higher-craft luxury composition with curated editorial beauty photography while preserving real salon work and Instagram/DIKIDI material. At the same time, the floating mobile booking pill overlapped lower sections on narrow viewports, several service and promotion slots lacked cohesive studio-lit imagery, and rapid anchor navigation needed synchronous reveal handling so sections never paused at zero opacity.

## Decision

Evolve the v2 design language into a crisp white-and-champagne editorial visual system paired with curated temporary studio and atmosphere photography:

1. **Pure white and champagne surface cadence:** Replace sand/cream bands with alternating pure white (`--white: #ffffff`) and warm champagne gradient surfaces (`--champagne-grad: linear-gradient(180deg, #f8f4ee 0%, #ede3d7 100%)`), paired with `--ink-950: #141211`, synced `#f8f4ee` `themeColor` metadata/manifest values, and `.mist-word` / `.ring-cta` circular hairline CTA primitives.
2. **Hero, Specialists, and mobile ergonomics:** Render the hero studio portrait directly without an initial `MaskReveal` clip delay; remove the redundant floating `<StickyBooking />` pill from `src/app/[locale]/layout.tsx`; unify `Specialists` cards to `align-items: stretch`, inline real-work attribution cleanly alongside each master's role, and omit star icons when `reviewsCount === 0`.
3. **Three-band Services architecture:** Restructure `Services` into three editorial bands — three white service pillar cards (`Hair`, `Nails`, `Massage`), a champagne `"We Offer"` tablist and white spa-menu price catalogue, and two 50/50 split banners for additional services (`Brows and lashes`, `Cosmetology`) with strengthened mobile gradient veils.
4. **Curated temporary studio and stock imagery:** Add 12 local Web-optimised JPEGs under `public/images/v2/studio/` (referenced via `src/content/images.ts`, `services.ts`, and `promotions.ts`, and credited in `docs/content/image-credits.md`), while preserving real `@reforma_salon` portfolio and Instagram posts (and cleanly cropping the bottom burned-in caption from `public/images/v2/gallery/hair-wash.jpg` to `720x880`). Non-salon stock photography is never labelled as a master's work, client, or team member and can be replaced file-for-file once original salon camera shoots are delivered.
5. **Responsive reveal and header polish:** Update `RevealObserver.tsx` with anchor-click, `hashchange`, and `End`-key reveal fallbacks, lower the header scrolled backdrop threshold to `window.scrollY > 4`, and gate `.close:hover` styles behind `@media (hover: hover)` in `MobileMenu.module.css`.

## Consequences

- Visually aligns the site with the Silke editorial benchmark (pure white breathing room, warm champagne stage, hairline circular CTA, three-band services showcase) across all three locales (`ru`, `be`, `en`) without breaking the 192-key message parity or typed domain catalogues.
- Every image slot renders a clean, high-resolution local asset (`public/images/v2/`), with clear separation between real salon work and temporary curated editorial photography.
- `<StickyBooking />` remains unused in layout to eliminate overlap on small screens while keeping the header booking CTA pinned.

## Alternatives considered

- **Hotlinking external stock CDNs directly:** Rejected by the photography and performance policies (`AGENTS.md` / [ADR 0006](0006-no-runtime-dependencies.md)); committing local `public/images/v2/studio/` JPEGs guarantees Next image optimisation and zero external runtime failures.
- **Keeping stock photos only for Hero and Contact:** Rejected because the Silke three-band Services showcase and dual Promotions cards require cohesive light-studio tonal harmony.
