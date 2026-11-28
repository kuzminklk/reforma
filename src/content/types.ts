/** Site locales. The default locale ("ru") carries the source content. */
export type LocaleCode = 'ru' | 'be' | 'en';

/** Localised value map for copy handled outside of the message catalogues. */
export type Localized = Record<LocaleCode, string>;

/** Service groups shown in the price list. */
export type ServiceCategoryId = 'hair' | 'coloring' | 'nails' | 'massage' | 'endospheres';

/** Gallery filters. */
export type GalleryCategory = 'hair' | 'color' | 'nails' | 'barber' | 'kids' | 'brows';
