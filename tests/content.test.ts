import {describe, expect, it} from 'vitest';
import {services, serviceCategories} from '@/content/services';
import {specialists} from '@/content/specialists';
import {reviews} from '@/content/reviews';
import {gallery} from '@/content/gallery';
import {
	getAdditionalServices,
	getGallery,
	getInstagramPosts,
	getPromotions,
	getReviews,
	getServiceCategories,
	getSpecialists,
} from '@/content';
import {instagramPosts} from '@/content/instagram';

const locales = ['ru', 'be', 'en'] as const;

describe('content seeds', () => {
	it('contains the full service catalogue', () => {
		expect(services).toHaveLength(61);
		expect(new Set(services.map((service) => service.id)).size).toBe(61);
		expect(new Set(services.map((service) => service.category))).toEqual(
			new Set(serviceCategories.map((category) => category.id)),
		);
	});

	it('keeps prices and durations sane', () => {
		for (const service of services) {
			expect(service.price).toBeGreaterThanOrEqual(0);
			if (service.durationMin !== null) {
				expect(service.durationMin).toBeGreaterThan(0);
			}
			expect(service.name.trim().length).toBeGreaterThan(0);
		}
	});

	it('contains the team, reviews, portfolio and Instagram feed', () => {
		expect(specialists).toHaveLength(6);
		expect(reviews).toHaveLength(8);
		expect(gallery).toHaveLength(16);
		expect(instagramPosts).toHaveLength(10);
		expect(new Set(gallery.map((item) => item.id)).size).toBe(gallery.length);
	});

	it('maps every gallery item to a known category', () => {
		const allowed = new Set(['hair', 'color', 'nails', 'barber', 'kids', 'brows']);
		for (const item of gallery) {
			expect(allowed.has(item.category)).toBe(true);
		}
	});
});

describe('locale overrides', () => {
	it.each(locales)('provides complete %s content', (locale) => {
		const categories = getServiceCategories(locale);
		expect(categories).toHaveLength(serviceCategories.length);
		for (const category of categories) {
			expect(category.title.trim().length).toBeGreaterThan(0);
			expect(category.lead.trim().length).toBeGreaterThan(0);
			expect(category.services.length).toBeGreaterThan(0);
			for (const service of category.services) {
				expect(service.name.trim().length).toBeGreaterThan(0);
			}
		}

		const team = getSpecialists(locale);
		expect(team).toHaveLength(specialists.length);
		for (const specialist of team) {
			expect(specialist.name.trim().length).toBeGreaterThan(0);
			expect(specialist.role.trim().length).toBeGreaterThan(0);
			expect(specialist.bio.trim().length).toBeGreaterThan(0);
			expect(specialist.specialties.length).toBeGreaterThan(0);
		}

		const testimonials = getReviews(locale);
		expect(testimonials).toHaveLength(reviews.length);
		for (const review of testimonials) {
			expect(review.text.trim().length).toBeGreaterThan(0);
			expect(review.service.trim().length).toBeGreaterThan(0);
			expect(review.rating).toBeGreaterThan(0);
		}

		const works = getGallery(locale);
		expect(works).toHaveLength(gallery.length);
		for (const work of works) {
			expect(work.alt.trim().length).toBeGreaterThan(0);
			expect(work.caption.trim().length).toBeGreaterThan(0);
			expect(work.src.startsWith('/images/')).toBe(true);
		}

		const posts = getInstagramPosts(locale);
		expect(posts).toHaveLength(instagramPosts.length);
		for (const post of posts) {
			expect(post.caption.trim().length).toBeGreaterThan(0);
			expect(post.permalink.startsWith('https://www.instagram.com/')).toBe(true);
		}

		const extras = getAdditionalServices(locale);
		expect(extras).toHaveLength(2);
		for (const extra of extras) {
			expect(extra.title.trim().length).toBeGreaterThan(0);
			expect(extra.lead.trim().length).toBeGreaterThan(0);
		}

		const promotions = getPromotions(locale);
		expect(promotions).toHaveLength(2);
		for (const promotion of promotions) {
			expect(promotion.title.trim().length).toBeGreaterThan(0);
			expect(promotion.body.trim().length).toBeGreaterThan(0);
			expect(promotion.action.trim().length).toBeGreaterThan(0);
		}
	});
});
