# 0006 — No runtime UI, animation or form libraries

Status: accepted
Date: 2026-11-28

## Context

The visual identity is specific: editorial typography, a floating pill header,
an infinite ticker, tinted typographic master cards, a masonry gallery with a
lightbox, a horizontal mobile menu and scroll reveals. Generic component
libraries, CSS frameworks and animation packages would be fought rather than
used, and every native dependency adds bundle weight, version churn and a new
style layer that could contradict the design tokens.

## Decision

Keep runtime dependencies to the framework and i18n layer: `next`, `react`,
`react-dom`, `next-intl` — plus `sharp` as the built-in image optimisation
backend. Write hand-written CSS Modules and inline SVG. Build interaction with
the platform:

- reveals: CSS transitions driven by a tiny `IntersectionObserver` client
  component (`RevealObserver`), with content visible without JavaScript;
- ticker: pure CSS keyframes, duplicated track marked `aria-hidden`;
- mobile menu / lightbox: React state over native semantics (`<dialog>` or a
  custom `role="dialog"` container), with scroll lock and focus management;
- service tabs: a small client component with `role="tablist"` semantics;
- locale switcher: a small popover with `aria-expanded`/listbox semantics;
- icons: one inline `Icons.tsx`;
- formatting: `Intl` APIs;
- tests: Vitest for pure logic and content contracts.

No Tailwind, no UI kit, no icon package, no animation library, no form library,
no analytics, no third-party scripts.

## Consequences

- Small bundle and full control of the rendered result; no library theme to
  override.
- More first-party CSS and JS to maintain; accessibility primitives are written
  by hand, so every interactive island needs a keyboard and focus review.
- Native elements (`dialog`, buttons, anchors, lists) carry most of the
  semantics; this reduces risk but does not replace testing.
- Icon set and motion vocabulary live in the repository and are part of the
  brand.
- Visual regression testing becomes more valuable, since no library provides
  default states.

## Alternatives considered

- **Tailwind CSS** — fast for generic layouts, but tends to flatten a bespoke
  editorial system; the team preferred semantic CSS Modules and tokens.
- **Framer Motion** — unnecessary for a handful of CSS-expressible animations.
- **A component library (shadcn/ui, Radix themes)** — solves dialogs and menus
  but imposes a look and an upgrade path the design does not need.
- **A form/analytics SDK** — the page has no forms and no analytics by design
  (see [booking flow](../specs/booking-flow.md)).

Related: [visual language](../design/visual-language.md),
[accessibility](../specs/accessibility.md),
[ADR 0001](0001-nextjs-app-router-next-intl.md).
