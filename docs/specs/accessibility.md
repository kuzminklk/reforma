# Accessibility

Status: implemented (v2 — QA-verified 2026-11-28; three v2 issues tracked)
Owner: Lead
Related: [site structure](site-structure.md) | [responsive layout](responsive-layout.md) |
[design brief](../design/brief.md)

## Problem

The site must be usable by keyboard users, screen-reader users, people who
prefer reduced motion and visitors on small screens — without compromising the
editorial design. A salon website is used by a broad local audience, including
older guests; clear focus, readable contrast and generous tap targets matter.

## Target

WCAG 2.2 level AA for the public page in all three locales, verified with a
manual keyboard pass, the Chrome accessibility tree and a computed-contrast
sweep (see [docs/qa/2026-11-28-v2-redesign.md](../qa/2026-11-28-v2-redesign.md)). axe-core
and Lighthouse are not installed in this environment and were not run — that is
recorded as a QA gap, not as a pass. Small, documented exceptions are listed in
the QA report rather than silently ignored.

## Behaviour

### Structure and landmarks

1. The first focusable element is a skip link to `#main`
   (`a11y.skip`); it becomes visible on focus.
2. One `header`, one `nav` per navigation region, one `main` and one `footer`.
   Every section is a `<section>` with an accessible name
   (`aria-labelledby` pointing at its heading) where it has a heading.
3. Exactly one `h1` (the hero title). The hero is `h1`, section titles are `h2`
   and card titles (master names, etc.) are `h3`; levels are not skipped. The
   ticker has no heading — it is decorative.
4. `<html lang>` matches the locale; the document title and description are
   localized. `lang` attributes are not used to mark Russian proper names
   inside English pages (names are transliterated in EN).
5. Decorative SVG icons are `aria-hidden="true"` and `focusable="false"`; the
   star rating exposes `role="img"` with an accessible `aria-label` such as
   `5 / 5`.

### Keyboard

6. Tab order follows the visual order: skip link → header (logo, navigation,
   locale switcher, phone, CTA) → main sections → footer.
7. Focus is always visible: a 2 px accent outline with offset on
   `:focus-visible`; focus styles are never removed.
8. The mobile menu is a dialog-like overlay: it moves focus into it, traps
   focus while open, closes on Escape / close button / backdrop / anchor
   activation, and returns focus to the menu trigger. Background scroll is
   locked while open.
9. The locale switcher is a button with an `aria-expanded` popover listbox;
   options are announced as selected; Escape and outside-click close it; focus
   returns to the trigger.
10. Service tabs are a tablist: `role="tab"`, `aria-selected`,
    `aria-controls`; `←`/`→` (and Home/End) move the selection; `Tab` leaves the
    tablist.
11. Gallery filter chips are toggle buttons with an announced pressed state.
12. The gallery lightbox is a native `<dialog>` (or equivalent): focus moves to
    the close button, Escape closes, `←`/`→` navigate, Tab stays inside, focus
    returns to the thumbnail that opened it, and body scroll is locked.
13. No interactive element is reachable only by hover. Reveal animations never
    gate access to content: without JavaScript and under reduced motion every
    element is visible.

### Content and images

14. Every meaningful image has localized `alt` text (hero, about collage,
    portfolio thumbnails and lightbox image). Purely decorative images (if any)
    use empty `alt` and are hidden from assistive technology.
15. Links that open a new tab are standard external anchors with
    `rel="noopener noreferrer"`; the accessible name is the visible label.
16. Buttons and links have descriptive accessible names; icon-only controls
    (menu, close, prev/next) use the `a11y.*` labels.
17. Forms: there are none. The page deliberately has no input fields.

### Motion, zoom and contrast

18. `prefers-reduced-motion: reduce` removes the reveal transitions, the
    marquee animation, smooth scrolling and all non-essential motion.
19. Text remains readable at 200% browser zoom and with reflow at 320 CSS px;
    no content is clipped or overlapped.
20. Contrast targets: body and UI text at least 4.5:1, large text at least
    3:1. The token palette currently measures:

| Pair                                 | Ratio   | Use                                                                    |
| ------------------------------------ | ------- | ---------------------------------------------------------------------- |
| `--ink-950` on `--sand-50`           | 17.41:1 | primary text on sand                                                   |
| `--ink-950` on `--sand-100`          | 16.28:1 | primary text on alt sections                                           |
| `--ink-500` on `--sand-50`           | 5.92:1  | muted body/labels on sand                                              |
| `--ink-500` on `--sand-100`          | 5.54:1  | muted text on alt sections                                             |
| `--accent` (#b1512f) on `--sand-50`  | 4.78:1  | accent labels and links                                                |
| `--cream` on `--accent`              | 5.05:1  | primary button text                                                    |
| `--cream` on `--accent-deep`         | 7.22:1  | primary button hover                                                   |
| `--sand-50` on `--ink-950`           | 17.41:1 | text on dark sections/footer                                           |
| `--ink-300` on `--ink-950`           | 8.23:1  | muted text on dark sections                                            |
| dark accent (#d07a52) on `--ink-950` | 5.87:1  | accent text on dark sections                                           |
| `--ink-400` on `--sand-50`           | 3.41:1  | **faint** metadata only — large text or non-essential, never body copy |

21. Disabled or secondary states are conveyed by more than colour alone.
22. Touch targets are at least 44×44 px for primary controls on mobile
    (implemented through the button min-heights and padded links).

## Acceptance criteria

- [x] Skip link, landmarks, one `h1` and ordered headings verified in the
      rendered DOM of all three locales (1 h1, 8 h2, 16 h3 — 25 headings; 49
      images with alt in v2).
- [x] Header navigation, mobile menu, locale switcher, tabs, gallery filter and
      lightbox are fully operable from the keyboard (verified: first Tab =
      skip link; menu Escape + focus return; tabs ArrowRight; lightbox
      arrows/Escape/focus restore).
- [x] Escape closes the mobile menu and the lightbox; focus is restored.
- [x] Every image has appropriate localized alt text (49/49, 0 broken).
- [x] No contrast failure in token-coloured text on flat surfaces (rose and ink
      pairs pass AA; the v1 About-stats defect was fixed with `--text-muted`).
- [x] Text over photography meets AA after the `53eb82a` fix: gallery caption
      scrim reaches 88% at the caption line, Instagram veil 82%, cream text with
      soft shadows (worst case ≈17:1 over a white photo).
- [x] The hero `h1` accessible name includes correct word spacing (fixed in
      commit `3477208` and re-verified).
- [x] The faint token is not used for body copy.
- [x] Reduced-motion emulation shows a static, complete page (reveals/mask
      reveals visible, marquee off, parallax untransformed, count-ups skipped,
      scroll-behavior auto).
- [ ] 200% zoom / 320 px reflow — **not tested** in this pass; the 360 px
      overflow matrix passed with no horizontal scrolling.
- [ ] axe-core/Lighthouse: not available in the environment; not run. A
      Lighthouse pass is recommended before the marketing launch.

## v2 verification results and known issues

Verified in the 2026-11-28 v2 pass on all three locales: one `h1` and an ordered
`h1 → h2 → h3` outline (25 headings), one top-level `header`, one `main`, one
`footer`, three `nav` landmarks, 49 images all with non-empty localized `alt`
and no broken image requests, 19 external links, no broken in-page anchors, skip
link first in the tab order with a visible 2 px focus ring, mobile menu dialog
with focus trap/Escape/focus restore and scroll lock, service tab keyboard
navigation, gallery filters and a lightbox with arrow/Home/End/Escape support,
focus restore, `aria-labelledby`/`aria-describedby` and an `aria-live` counter,
sticky booking pill removed from the tab order when hidden, and reduced motion
disabling parallax, count-ups, marquees and reveals.

Known issues (file references in the
[v2 QA report](../qa/2026-11-28-v2-redesign.md)):

- **D6 (fixed in `53eb82a`)** — gallery caption/category text and the Instagram
  date badge now use stronger scrims (88% / 82%), cream text and text shadows;
  re-verified by computed styles and refreshed screenshots.
- **D9 (fixed in `12cebf7`)** — the sticky booking pill no longer treats itself
  as a covering CTA; it is visible and focusable past the hero and leaves the
  tab order while hidden.
- **D8 (fixed in `12cebf7`)** — the count-up renders the server-formatted string
  first and finishes on it, so `/be` no longer logs React #418 and always ends
  on the correct BE value.
- **D2** — the hero `h1` accessible name lost the space after the accent `<em>`;
  fixed in commit `3477208` with an explicit `aria-label`, re-verified in the
  Chrome accessibility tree (`Стиль, в котором вы узнаёте себя`,
  `Style that feels like you`, `Стыль, у якім вы пазнаеце сябе`).
- **D1** — the count-up `StatCounter` used a fixed `ru-RU` formatter; fixed in
  `3477208` by passing the active locale (EN `1,918`/`5.0`).

## Out of scope

- WCAG AAA.
- A separate high-contrast theme or text-size widget.
- Screen-reader testing on physical devices (manual virtual-buffer checks only).

## Verification

Keyboard walkthrough, Chrome accessibility tree inspection (`Accessibility.
getPartialAXTree` for the h1 and main controls), reduced motion emulation
(`prefers-reduced-motion: reduce`), a computed-contrast sweep of visible text,
and the DOM/overflow matrix recorded in the v2 QA report. Re-run the pass after
any new interactive component is added — especially `StatCounter` and `StickyBooking`.
