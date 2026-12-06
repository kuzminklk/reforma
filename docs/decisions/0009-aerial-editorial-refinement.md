# 0009 — Aerial editorial visual refinement

Status: accepted
Date: 2026-12-07

## Context

The v2 photography-led redesign ([ADR 0008](0008-v2-photography-led-redesign.md)) introduced real salon imagery and the rosewood signature, but accumulated visual density across sections: a floating pill header with a secondary top strip, overlapping portrait stickers, tilted collage cards, background ghost wordmarks, tinted gradients and index badges over photographs, boxed card wrappers around services/specialists/reviews/contact facts, duplicated summary statistics, and redundant booking widgets. The client requested a calmer, more aerial, clear, rich, and spacious presentation ("less is more") while preserving all domain facts, trilingual parity (`ru`, `be`, `en`), and photography-honesty guarantees.

## Decision

Refine the v2 visual language into a spacious, unboxed editorial composition without changing the underlying domain catalogues, message key tree, or external integrations:

1. **Alabaster canvas and lighter typographic hierarchy:** Lighten surface tokens (`--sand-50: #fbf9f5`, `--cream: #fffdf9`), soften elevation shadows and hairlines, set display headings to weight `400` with relaxed line-heights, and reduce background grain opacity (`0.14`).
2. **Full-width editorial top bar:** Replace the floating rounded capsule header and top phone/hours strip with a weightless, hairline-bordered top bar (`0px` offset) that turns frosted alabaster on scroll.
3. **Uncluttered hero and service ribbon:** Remove the giant ghost watermark, anniversary stamp, tilted detail card, circular booking badge, and bottom scroll button; keep the headline, CTA, rating proof, one unobstructed arch portrait with the handwritten accent positioned clear of the curve, and a light hairline marquee ribbon.
4. **Eliminate duplicated stats and rotated collages:** Keep the signature numbers in `FactStrip` alone (removing the duplicate row from `About`), replace the four-photo tilted `About` collage with an un-rotated two-photo diptych with captions below the images, and replace bordered icon bullets with hairline-separated typographic rows.
5. **Open spa-menu services and clean grids:** Strip shadows, index overlays, dotted leaders, and duplicate transfer cards from `Services`; unify `Specialists` into a flat, unboxed 3-column grid with `4:5` frames and clean text specialties; move `Gallery` and `InstagramFeed` captions/dates cleanly beneath unobstructed photography (eliminating low-contrast overlays); convert `Reviews` to an unboxed featured story plus a 3-column hairline grid; align `Promotions` evenly; move the `Contact` booking action inline beside an unobstructed arch portrait over a hairline contact ledger; and hide the redundant floating booking pill on desktop (`>= 64rem`) where the header CTA remains pinned.
6. **Footer attribution:** Keep the oversized wordmark clean without a floating script overlay and link the studio (`digital-belarus.vercel.app`) and author (`kuzminklk.vercel.app/about`) pages.

## Consequences

- Every photograph in `About`, `Specialists`, `Gallery`, `InstagramFeed`, `Promotions`, and `Contact` is rendered unobstructed with readable, high-contrast captions on the page canvas.
- Text-on-canvas and spacing density improve markedly across desktop and mobile while keeping all 192 message keys, 61 services, 6 specialists, 16 gallery works, 10 Instagram posts, 8 reviews, and 2 promotions intact.
- `heroImages.mood`, `aboutImages.process`, and `brandLogo` remain catalogued in `src/content/images.ts` for reference without being rendered on the homepage.

## Alternatives considered

- **Full visual rewrite or new design system:** Unnecessary — the rosewood palette, Manrope/Cormorant Garamond/Caveat font pairing, and section sequence already fit the salon; subtractive restraint achieved the aerial result without risking content or accessibility regressions.
- **Removing sections entirely:** Rejected to preserve the salon's complete DIKIDI service catalogue, Instagram social proof, reviews, and dual offers.
