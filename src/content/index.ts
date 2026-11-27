import {services, serviceCategories} from './services';
import type {ServiceSeed} from './services';
import {specialists} from './specialists';
import type {SpecialistSeed} from './specialists';
import {reviews} from './reviews';
import type {ReviewSeed} from './reviews';
import {gallery} from './gallery';
import type {GallerySeed} from './gallery';
import {be} from './locales/be';
import {en} from './locales/en';
import type {LocaleContent} from './locale-content';
import type {GalleryCategory, LocaleCode, ServiceCategoryId} from './types';
import {toLocaleCode} from './locale';

const overrides: Record<LocaleCode, LocaleContent | null> = {ru: null, be, en};

function resolve(locale: string): LocaleCode {
	return toLocaleCode(locale);
}

/* Services ---------------------------------------------------------------- */

export interface ServiceView extends ServiceSeed {
	name: string;
}

export interface ServiceCategoryView {
	id: ServiceCategoryId;
	title: string;
	lead: string;
	services: ServiceView[];
}

export function getServiceCategories(locale: string): ServiceCategoryView[] {
	const content = overrides[resolve(locale)];
	return serviceCategories.map((category) => ({
		id: category.id,
		title: content?.categories[category.id].title ?? category.title,
		lead: content?.categories[category.id].lead ?? category.lead,
		services: services
			.filter((service) => service.category === category.id)
			.map((service) => ({
				...service,
				name: content?.services[service.id] ?? service.name,
			})),
	}));
}

/* Specialists ------------------------------------------------------------- */

export interface SpecialistView extends Omit<SpecialistSeed, 'role' | 'bio' | 'specialties'> {
	role: string;
	bio: string;
	specialties: readonly string[];
}

export function getSpecialists(locale: string): SpecialistView[] {
	const content = overrides[resolve(locale)];
	return specialists.map((specialist) => {
		const override = content?.specialists[specialist.id];
		return {
			...specialist,
			name: override?.name ?? specialist.name,
			role: override?.role ?? specialist.role,
			bio: override?.bio ?? specialist.bio,
			specialties: override?.specialties ?? specialist.specialties,
		};
	});
}

/* Reviews ----------------------------------------------------------------- */

export interface ReviewView extends Omit<ReviewSeed, 'text' | 'service' | 'author'> {
	author: string;
	text: string;
	service: string;
}

export function getReviews(locale: string): ReviewView[] {
	const content = overrides[resolve(locale)];
	return reviews.map((review) => {
		const override = content?.reviews[review.id];
		return {
			...review,
			author: override?.author ?? review.author,
			text: override?.text ?? review.text,
			service: override?.service ?? review.service,
		};
	});
}

/* Gallery ----------------------------------------------------------------- */

export interface GalleryView extends Omit<GallerySeed, 'alt' | 'caption' | 'category'> {
	alt: string;
	caption: string;
	category: GalleryCategory;
}

export function getGallery(locale: string): GalleryView[] {
	const content = overrides[resolve(locale)];
	return gallery.map((item) => {
		const override = content?.gallery[item.id];
		return {
			...item,
			alt: override?.alt ?? item.alt,
			caption: override?.caption ?? item.caption,
		};
	});
}
