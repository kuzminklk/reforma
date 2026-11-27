# Portfolio and gallery

Status: implemented (QA-verified 2026-11-28)
Owner: Lead / builder
Related: [booking flow](booking-flow.md) | [responsive layout](responsive-layout.md) |
[ADR 0005](../decisions/0005-image-sourcing-and-processing.md)

## Problem

In a beauty business the work itself is the argument. The site needs to show
real salon results — haircuts, colour, barbering, nails and a children's
haircut — in a way that is quick to browse, honest about provenance and usable
with a keyboard.

## Data model

`src/content/gallery.ts` holds 12 portfolio items:

```ts
interface GallerySeed {
  id: string; // stable id, e.g. "short-haircut"
  src: string; // /images/works/work-NN.jpg
  width: number; // intrinsic pixel width, for aspect ratio
  height: number; // intrinsic pixel height
  category: GalleryCategory; // hair | color | nails | barber | kids
  alt: string; // Russian source accessible description
  caption: string; // Russian source visible caption
}
```

`getGallery(locale)` merges the seeds with translated `alt` and `caption`
values. The image files are the salon's own photography; the seed dimensions
match the real JPEGs (960×1280, 1080×1080, 1024×1024, etc.), so the grid can
reserve space and avoid layout shift.

## Catalogue

12 works in five filters (the "All" view plus four categories):

| Filter   | Service area     | Works | Seed ids                                                     |
| -------- | ---------------- | ----: | ------------------------------------------------------------ |
| `all`    | everything       |    12 | —                                                            |
| `hair`   | haircuts/styling |     4 | `short-haircut`, `sleek-bob`, `medium-length`, `retro-waves` |
| `color`  | colouring        |     3 | `warm-blonde`, `beach-waves`, `highlights`                   |
| `nails`  | manicure         |     2 | `pink-nails`, `nude-nails`                                   |
| `barber` | men's cuts/beard |     2 | `mens-cut`, `skin-fade`                                      |
| `kids`   | children's cuts  |     1 | `kids-cut`                                                   |

The same photography is reused editorially outside the gallery: `work-16.jpg`
is the hero portrait, `work-06.jpg` and `work-09.jpg` form the About collage.
`public/images/works/` ships 17 JPEGs; five are not referenced by the current
content (kept as alternative shots). See
[docs/design/visual-language.md](../design/visual-language.md) for the image
treatment.

## Behaviour

1. The gallery section has a heading (label, title, lead) and filter chips:
   All / Hair / Colour / Nails / Barber / Kids, labelled from
   `gallery.filters`.
2. Filtering is client-side: the grid re-renders with the matching works and no
   other section state changes. The active chip has a visible selected state and
   `aria-pressed` (or an equivalent announced state).
3. The grid is a masonry-style layout with varied image spans; each image uses
   `next/image` with its real `width`/`height`, a `sizes` hint matching the
   responsive columns and lazy loading below the fold. The hero image is the
   only `priority` image in the page. Filter chips also display their counts
   (All 12, Hair 4, Colour 3, Nails 2, Barber 2, Kids 1) and the chip row scrolls
   horizontally on narrow screens instead of wrapping the page.
4. Clicking or activating a work opens an accessible lightbox rendered through
   a React portal above the fixed header (`role="dialog"`, `aria-modal="true"`,
   `aria-labelledby` = caption, `aria-describedby` = counter): large image,
   caption, category, counter `{current} / {total}` as an `aria-live` region,
   and previous/next controls.
5. Lightbox keyboard contract: `←`/`→` move between works, `Escape` closes, the
   close button closes, focus returns to the thumbnail that opened it, and the
   background scroll is locked while it is open.
6. Filters and the lightbox respect `prefers-reduced-motion`: no zoom/fade
   animation is required for comprehension.
7. The consent note (`gallery.note`: photos are published with the guests'
   consent) is visible near the gallery.
8. Images never overflow their cells and never cause horizontal scrolling.

## Content

| namespace                        | What it holds                                    |
| -------------------------------- | ------------------------------------------------ |
| `gallery.label/title/lead/note`  | section copy and the consent note                |
| `gallery.filters.*`              | filter labels (all/hair/color/nails/barber/kids) |
| `gallery.open/close/prev/next`   | accessible action labels                         |
| `gallery.counter`                | ICU counter `{current} / {total}`                |
| `a11y.galleryFilter`             | accessible name of the filter group              |
| `src/content/gallery.ts`         | the 12 seeds with dimensions and categories      |
| `src/content/locales/{be,en}.ts` | translated `alt` and `caption`                   |

## Acceptance criteria

- [x] 12 works render in the "All" view; every category filter yields the
      expected count.
- [x] Every image is the salon's own photography, loaded through `next/image`.
- [x] Every image has localized alt text and a visible caption in the lightbox.
- [x] The lightbox opens, navigates with arrows, closes on Escape and returns
      focus to the opener.
- [x] Filter chips and lightbox controls are keyboard operable.
- [x] No layout shift when images load (intrinsic dimensions reserved).
- [x] No horizontal overflow at 360 px.
- [x] The consent note is present in all three locales.

## Out of scope

- Video, before/after sliders or social embeds.
- Downloading the originals, image search or a separate gallery page.
- Photography that the salon has not confirmed for publication.

## Verification

Headless-Chrome screenshots of the grid and an open lightbox at desktop, tablet
and mobile widths; a keyboard pass (`Tab`, `Enter`, `←`, `→`, `Escape`).
2026-11-28 results: 12 tiles in "All"; colour filter yields 3; lightbox opens
with "1 / 12", `→` advances to "2 / 12", `Escape` closes and returns focus to
the opening thumbnail; `aria-labelledby`/`aria-describedby` resolve to the
caption and counter; scroll is locked while open. Evidence:
[docs/qa/2026-11-28-launch.md](../qa/2026-11-28-launch.md).
