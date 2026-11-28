# 0004 — Warm sand editorial design language

Status: superseded by [0008](0008-v2-photography-led-redesign.md) (v2 redesign)
Date: 2026-11-28

## Context

The reference is the **Silke — Premium Hair Salon Website** concept
(Behance/Contra, RenderForge Digital): oversized editorial headlines, warm
sand/cream surfaces, near-black ink, a single terracotta accent, generous
whitespace, small uppercase tracked labels, handwriting accents, rounded cards
and full-bleed photography. The salon is real, unisex and located in a small
Belarusian city; it should read as premium but warm and human, not cold,
corporate or metropolitan.

A second constraint comes from the content: the team has real work photography,
but no verified portrait photos of the six masters. Inventing portraits or using
stock people would be dishonest and off-brand.

## Decision

Adopt a warm sand editorial language derived from the reference and encode it in
tokens:

- Surfaces: `--sand-50 #fbf6ef`, `--sand-100 #f6eee3`, `--sand-200/300` for
  nested surfaces and borders; `--cream #fffdf8` for cards.
- Ink: `--ink-950 #161110` (near-black, warm) through `--ink-300`.
- One accent: terracotta `--accent #b1512f` (a lighter `#d07a52` on dark
  surfaces), used for labels, links, hover states, small script accents and the
  primary button hover — never as a large surface.
- Typography: Manrope for display and body, Caveat for handwritten accents
  (`reforma`, «наши услуги»), Cormorant Garamond italic for editorial quotes.
- Shape: rounded cards (`--radius-card` 1.4rem) and pill buttons
  (`--radius-pill`), soft warm shadows, thin rules.
- Sections alternate sand/cream surfaces and finish with a dark contact + footer
  block (`data-theme="dark"`).
- Master cards are deliberately typographic: tinted panels with a large
  monogram, name, role, short bio, specialty chips, rating and booking link. No
  per-master portraits until the salon supplies real, verified photography.

## Consequences

- Coherent, distinct identity with a strict palette — easy to extend and review.
- No portrait photography means the team section is honest but less personal;
  varied tints, monograms and typography must carry it. Real portraits can
  replace the cards later without changing the data model.
- A dark closing block gives the page a strong finish and reuses the same
  tokens.
- The warm palette is deliberately narrow: adding a second hue would weaken the
  system and requires a new ADR.
- The marquee and reveals must stay slow and restrained to keep the "quietly
  luxurious" register.

## Alternatives considered

- **Cold minimal black/white** — clean but sterile; does not match the salon's
  warmth or the reference.
- **Dark luxury with gold accents** — a common beauty-salon cliché; the
  reference is warm sand, not black-and-gold.
- **Full stock-photography portrait grid** — dishonest without real portraits
  and contradicted by the no-stock rule.

> Superseded: the v2 redesign kept the warm sand base but replaced the
> terracotta accent with the rosewood signature, added photography-led
> composition and serif statements. See [0008](0008-v2-photography-led-redesign.md).

Related: [visual language](../design/visual-language.md),
[typography](../design/typography.md),
[design brief](../design/brief.md) (Lead-owned).
