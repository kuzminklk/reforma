/** Salon promotions and signature facts (sourced from the salon's Instagram). */
import type {ImageRef} from './images';

export interface PromotionSeed {
	id: 'transfer' | 'certificate';
	image: ImageRef;
	/** Russian source title / body / action label. */
	title: string;
	body: string;
	action: string;
}

export const transferPromotion: PromotionSeed = {
	id: 'transfer',
	image: {
		src: '/images/v2/studio/promo-transfer.jpg',
		width: 1200,
		height: 900,
	},
	title: 'Трансфер в подарок',
	body: 'При записи на комплекс услуг от 200 BYN мы оплачиваем такси до салона: покажите стоимость поездки в приложении, и мы вычтем её из чека.',
	action: 'Записаться',
};

export const certificatePromotion: PromotionSeed = {
	id: 'certificate',
	image: {
		src: '/images/v2/studio/promo-certificate.jpg',
		width: 1200,
		height: 900,
	},
	title: 'Подарочный сертификат',
	body: 'Подарите заботу: сертификат Reforma на любую сумму — для мамы, подруги или себя. Оформляем в салоне и онлайн.',
	action: 'Узнать подробнее',
};

export const signatureFacts = {
	foundedYear: 2021,
	// March 2026 anniversary post: "5 лет вместе".
	anniversaryYears: 5,
	instagramFollowers: 1918,
	instagramPosts: 200,
	transferThresholdByn: 200,
} as const;
