# Portfolio, Instagram feed and lightbox (v2)

Status: implemented (v2 — QA-verified 2026-11-28)
Owner: Lead / builder
Related: [booking flow](booking-flow.md) | [responsive layout](responsive-layout.md) |
[ADR 0008](../decisions/0008-v2-photography-led-redesign.md) |
[image credits](../content/image-credits.md)

## Problem

In a beauty business the work itself is the argument. v2 needs to show real
salon results — haircuts, colour, nails, barbering, children's cuts, brows — and
the everyday life of the salon from Instagram, in a way that is quick to browse,
honest about provenance and usable with a keyboard.

## Data model

`src/content/gallery.ts` holds 16 portfolio items:

```ts
interface GallerySeed {
  id: string; // stable id, e.g. "waves-front"
  src: string; // /images/v2/gallery/…
  width: number; // intrinsic pixel width
  height: number;
  category: GalleryCategory; // hair | color | nails | barber | kids | brows
  alt: string; // Russian source accessible description
  caption: string; // Russian source visible caption
}
```

`getGallery(locale)` merges the seeds with translated `alt`/`caption`.
`src/content/instagram.ts` holds 10 real posts (`id`, `src`, dimensions, ISO
`date`, `likes`, Russian `caption`, `permalink`, `kind: feed | clips |
carousel`); `getInstagramPosts(locale)` translates the caption. Image sources
are the salon's Instagram and DIKIDI material — see
[image credits](../content/image-credits.md).

## Portfolio catalogue

16 works in seven filters (the "All" view plus six categories):

| Filter   | Works | Seeds                                                                                            |
| -------- | ----: | ------------------------------------------------------------------------------------------------ |
| `all`    |    16 | —                                                                                                |
| `hair`   |     7 | `waves-front`, `portrait-red`, `portrait-brunette`, `portrait-bob`, `bride`, `updo`, `hair-wash` |
| `color`  |     2 | `waves-back`, `portrait-blonde`                                                                  |
| `nails`  |     3 | `nails-nude`, `nails-white`, `pedicure-pink`                                                     |
| `barber` |     2 | `men-cut`, `fade` (legacy DIKIDI photos)                                                         |
| `kids`   |     1 | `kids-bow`                                                                                       |
| `brows`  |     1 | `beauty-macro`                                                                                   |

The month's highlights are also reused editorially: hero portrait
(`hero/hero-waves.jpg`), hero detail (`hero/hero-mood.jpg`, licensed Unsplash
atmosphere), About team/interior/process, master work images, promotions and the
contact mirror.

## Behaviour

1. The chapter opens with the numbered `04` heading, label, title and lead.
2. Seven filter chips (All / Hair / Colour / Nails / Barber / Kids / Brows) with
   `aria-pressed`, live counts and a decorative `06 / 16` read-out; the chip row
   scrolls horizontally on narrow screens.
3. The magazine wall uses curated aspect ratios (4/5, 1/1, 3/4, 2/3) with varied
   spans; each tile is a `next/image` `fill` inside an aspect-ratio frame with a
   `sizes` hint, lazy loading below the fold, `.image-zoom` hover/focus, an
   index, a caption/category overlay and an accessible button label
   (“Открыть фото: …”).
4. Clicking or activating a tile opens the portaled lightbox: dark editorial
   stage, large image, category, counter (`01 / 16` — zero-padded by design),
   caption, a thumbnail filmstrip, previous/next controls and close.
5. Lightbox keyboard contract: `←`/`→` move, Home/End jump, `Escape` closes, Tab
   is trapped, focus returns to the opening thumbnail, body scroll is locked and
   the dialog renders above the fixed header (`role="dialog"`,
   `aria-modal="true"`, `aria-labelledby` caption, `aria-describedby` counter,
   counter `aria-live="polite"`).
6. The chapter closes with “Больше работ в Instagram” (external CTA) and the
   consent note (`gallery.note`).
7. The **Instagram chapter** (`#instagram`, numbered `05`) shows the follower and
   post proof (1918 / 200) plus 10 real posts in a horizontal snap rail: image,
   kind badge, caption excerpt, likes (`instagram.likes`), localized date and an
   external permalink on both the image and the handle. It is server-rendered
   and works without JavaScript; the source note and the `@reforma_salon` CTA
   close the chapter.
8. Images never overflow their cells and never cause horizontal scrolling.

## Content

| namespace                                                                                                            | What it holds                                 |
| -------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| `gallery.label/title/lead/note/instagramCta`, `gallery.filters.*`, `gallery.open/close/prev/next`, `gallery.counter` | portfolio copy and action labels              |
| `instagram.label/title/lead/cta/likes/sourceNote/postLabel`                                                          | feed copy                                     |
| `common.followers/publications`                                                                                      | follower/post labels                          |
| `src/content/gallery.ts`, `src/content/instagram.ts`                                                                 | seeds                                         |
| `src/content/locales/{be,en}.ts`                                                                                     | translated alt, caption and Instagram caption |

## Acceptance criteria

- [x] 16 works render in "All"; every filter yields the expected count
      (verified 16/7/2/3/2/1/1).
- [x] Every portfolio image is salon/DIKIDI photography; atmosphere stock is not
      used in the portfolio.
- [x] Every image has localized alt text and a visible caption in the lightbox.
- [x] The lightbox opens, navigates with arrows/Home/End, closes on Escape and
      returns focus to the opener.
- [x] Filter chips and lightbox controls are keyboard operable.
- [x] 10 Instagram posts render with captions, likes, localized dates and
      permalinks; the rail is natively scrollable and works without JavaScript.
- [x] No layout shift when images load (intrinsic dimensions reserved).
- [x] No horizontal overflow at 360 px.
- [x] The consent note and the Instagram source note are present in all three
      locales.

## Known limitations

- Caption/category overlays and the Instagram date badge sit over photography;
  their dedicated scrims (gallery 88% bottom tint, Instagram 82% veil) with
  cream text and text shadows keep them legible even on bright photos (D6,
  fixed in `53eb82a`). Keep the scrims when changing overlay text colours.
- The portfolio mixes salon photography with two legacy DIKIDI men's-haircut
  photos; both are credited in `docs/content/image-credits.md`.

## Out of scope

- Video, before/after sliders or social embeds.
- Downloading originals, image search or a separate gallery/Instagram page.
- Photography the salon has not confirmed for publication.

## Verification

Headless-Chrome screenshots of the wall, an open lightbox and the Instagram rail
at desktop, tablet and mobile widths; keyboard pass (`Tab`, `Enter`, `←`, `→`,
`Home`, `End`, `Escape`). Results in
[docs/qa/2026-11-28-v2-redesign.md](../qa/2026-11-28-v2-redesign.md).
