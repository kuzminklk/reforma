import {services, serviceCategories, additionalServices} from './services';
import type {AdditionalServiceSeed, ServiceSeed} from './services';
import {specialists} from './specialists';
import type {SpecialistSeed} from './specialists';
import {reviews} from './reviews';
import type {ReviewSeed} from './reviews';
import {gallery} from './gallery';
import type {GallerySeed} from './gallery';
import {instagramPosts} from './instagram';
import type {InstagramSeed} from './instagram';
import {certificatePromotion, transferPromotion} from './promotions';
import type {PromotionSeed} from './promotions';
import {be} from './locales/be';
import {en} from './locales/en';
import type {LocaleContent} from './locale-content';
import type {GalleryCategory, LocaleCode, ServiceCategoryId} from './types';

const overrides: Record<LocaleCode, LocaleContent | null> = {ru: null, be, en};

function resolve(locale: string): LocaleCode {
	return locale === 'be' || locale === 'en' ? locale : 'ru';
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

export interface AdditionalServiceView extends AdditionalServiceSeed {
	title: string;
	lead: string;
}

export function getAdditionalServices(locale: string): AdditionalServiceView[] {
	const content = overrides[resolve(locale)];
	return additionalServices.map((service) => ({
		...service,
		title: content?.additionalServices[service.id].title ?? service.title,
		lead: content?.additionalServices[service.id].lead ?? service.lead,
	}));
}

/* Specialists ------------------------------------------------------------- */

export interface SpecialistView extends Omit<
	SpecialistSeed,
	'role' | 'bio' | 'specialties' | 'workImage'
> {
	role: string;
	bio: string;
	specialties: readonly string[];
	workImage: {src: string; width: number; height: number} | null;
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

/* Instagram feed ---------------------------------------------------------- */

export interface InstagramView extends Omit<InstagramSeed, 'caption'> {
	caption: string;
}

export function getInstagramPosts(locale: string): InstagramView[] {
	const content = overrides[resolve(locale)];
	return instagramPosts.map((post) => ({
		...post,
		caption: content?.instagram[post.id].caption ?? post.caption,
	}));
}

/* Promotions -------------------------------------------------------------- */

export interface PromotionView extends Omit<PromotionSeed, 'title' | 'body' | 'action'> {
	title: string;
	body: string;
	action: string;
}

export function getPromotions(locale: string): PromotionView[] {
	const content = overrides[resolve(locale)];
	return [transferPromotion, certificatePromotion].map((promotion) => {
		const override = content?.promotions[promotion.id];
		return {
			...promotion,
			title: override?.title ?? promotion.title,
			body: override?.body ?? promotion.body,
			action: override?.action ?? promotion.action,
		};
	});
}
