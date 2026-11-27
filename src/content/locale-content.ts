import type {GalleryId} from './gallery';
import type {ReviewId} from './reviews';
import type {ServiceCategoryId} from './types';
import type {ServiceId} from './services';
import type {SpecialistId} from './specialists';

/**
 * Per-locale overrides for the content seeds. The Russian source content is
 * kept in the seed modules themselves; Belarusian and English translations
 * live in `src/content/locales/` and are merged by `src/content/index.ts`.
 */
export interface LocaleContent {
	services: Record<ServiceId, string>;
	categories: Record<ServiceCategoryId, {title: string; lead: string}>;
	specialists: Record<
		SpecialistId,
		{name: string; role: string; bio: string; specialties: string[]}
	>;
	reviews: Record<ReviewId, {text: string; service: string; author: string}>;
	gallery: Record<GalleryId, {alt: string; caption: string}>;
}
