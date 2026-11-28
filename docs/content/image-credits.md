# Image credits

All photographs on the Reforma website are used with the rights holder’s
permission. Salon photography belongs to «Reforma» and may not be reused
elsewhere; the atmosphere photographs below are licensed stock and are
credited for reference.

## Salon photography — Instagram @reforma_salon

Captured 2026-11-28 from the salon’s public Instagram account. These files
live in `public/images/v2/` and are used for the hero, about, services,
portfolio and Instagram sections.

| Site asset              | Instagram post                                                    |
| ----------------------- | ----------------------------------------------------------------- |
| `hero/hero-waves.jpg`   | https://www.instagram.com/p/DXghlQ1DOjE/                          |
| `hero/hero-side.jpg`    | https://www.instagram.com/p/DXghlQ1DOjE/                          |
| `about/team.jpg`        | https://www.instagram.com/p/DV4ZCoujHLw/                          |
| `about/interior.jpg`    | https://www.instagram.com/p/DIIoIlNtgl0/                          |
| `about/process.jpg`     | https://www.instagram.com/p/DIIoIlNtgl0/                          |
| `gallery/*`             | mixed posts — see `src/content/gallery.ts` for alt/caption source |
| `instagram/*`           | ten posts linked individually in `src/content/instagram.ts`       |
| `promo/certificate.jpg` | https://www.instagram.com/p/DKHZrFCsOxU/                          |
| `brand/logo.jpg`        | salon profile avatar (public)                                     |
| `contact/salon.jpg`     | https://www.instagram.com/p/DKHZrFCsOxU/                          |
| `contact/mirror.jpg`    | https://www.instagram.com/p/DIIoIlNtgl0/                          |

The original import manifest with post captions and likes is kept outside
the repository; the site never hotlinks Instagram CDN URLs — every image is
downloaded, resized and served from `public/images/v2/`.

## Stock atmosphere photography — Unsplash License

Free for commercial use under the [Unsplash License](https://unsplash.com/license);
credited here as a courtesy. Files were downloaded at full resolution and
resized for the web.

| Site asset                                       | Photographer                                                 | Photo                                                                                                              |
| ------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| `public/images/v2/hero/hero-mood.jpg`            | [Fahrad Norouzi](https://unsplash.com/@norouzipic)           | [Unsplash](https://unsplash.com/photos/a-woman-with-her-eyes-closed-Udy1IKvjeJU)                                   |
| `public/images/v2/about/portrait.jpg`            | [Jakub Flis](https://unsplash.com/@imperialart)              | [Unsplash](https://unsplash.com/photos/a-woman-in-a-strapless-dress-posing-for-a-picture-eU0-jsdoGGo)              |
| `public/images/v2/editorial/hair-bw.jpg`         | [shahin khalaji](https://unsplash.com/@shahinkhalaji)        | [Unsplash](https://unsplash.com/photos/woman-in-black-long-sleeve-shirt-sitting-on-brown-wooden-chair-c84CF8ZRQjM) |
| `public/images/v2/editorial/colour-portrait.jpg` | [Amir Seilsepour](https://unsplash.com/@amiresel)            | [Unsplash](https://unsplash.com/photos/woman-with-blue-eyes-and-brown-eyes-pItSSy1-7R8)                            |
| `public/images/v2/editorial/blowdry.jpg`         | [Adam Winger](https://unsplash.com/@awcreativeut)            | [Unsplash](https://unsplash.com/photos/hairstylist-blow-drying-client-hair-FkAZqQJTbXM)                            |
| `public/images/v2/editorial/salon-bright.jpg`    | [Benyamin Bohlouli](https://unsplash.com/@benyamin_bohlouli) | [Unsplash](https://unsplash.com/photos/modern-hair-salon-with-black-chairs-LGXN4OSQSa4)                            |
| `public/images/v2/editorial/manicure.jpg`        | [Pablo Escobar](https://unsplash.com/@pabloescobar98)        | [Unsplash](https://unsplash.com/photos/a-woman-is-doing-a-manicure-on-a-childs-hand-zRkla85Xe2o)                   |
| `public/images/v2/editorial/brow-work.jpg`       | [LOLA AZIZADA](https://unsplash.com/@kalpa_mahagamage)       | [Unsplash](https://unsplash.com/photos/a-woman-getting-her-make-up-done-with-a-brush-I3y-aJ4DWng)                  |
| `public/images/v2/editorial/massage-bw.jpg`      | [Katherine Hanlon](https://unsplash.com/@tinymountain)       | [Unsplash](https://unsplash.com/photos/woman-in-white-t-shirt-83RTpUBjyYY)                                         |
| `public/images/v2/editorial/work.jpg`            | [Adam Winger](https://unsplash.com/@awcreativeut)            | [Unsplash](https://unsplash.com/photos/woman-holding-hair-dryer-WXmHwPcFamo)                                       |
| `public/images/v2/services/massage.jpg`          | [alan caishan](https://unsplash.com/@caishan119)             | [Unsplash](https://unsplash.com/photos/woman-lying-with-prone-position-cU53ZFBr3lk)                                |

## DIKIDI portfolio

Two legacy men’s haircut photos in the portfolio (`gallery/men-cut.jpg`,
`gallery/fade.jpg`) come from the salon’s public DIKIDI work gallery
(`reforma_salon_krasoty_1901941`).

## Fonts

Manrope, Caveat and Cormorant Garamond are served through `next/font`
(Google Fonts, SIL Open Font License). No runtime font requests are made to
third-party servers.
