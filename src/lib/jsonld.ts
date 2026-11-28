import {getAddressParts, getBookingUrl, salon} from '@/content/salon';
import type {LocaleCode} from '@/content/types';
import {site} from './site';

const dayMap: Record<string, string> = {
	mon: 'Monday',
	tue: 'Tuesday',
	wed: 'Wednesday',
	thu: 'Thursday',
	fri: 'Friday',
	sat: 'Saturday',
	sun: 'Sunday',
};

const slogans: Record<LocaleCode, string> = {
	ru: 'Reформа — всё лучшее здесь',
	be: 'Reforma — усё лепшае тут',
	en: 'Reforma — all the best is here',
};

/** BeautySalon structured data for search engines. */
export function buildSalonJsonLd(locale: LocaleCode): Record<string, unknown> {
	const address = getAddressParts(locale);
	const bookingUrl = getBookingUrl(locale);

	return {
		'@context': 'https://schema.org',
		'@type': 'BeautySalon',
		'@id': `${site.url}/#salon`,
		name: salon.name,
		alternateName: salon.nameRu,
		url: `${site.url}/${locale}`,
		image: `${site.url}/images/v2/hero/hero-waves.jpg`,
		logo: `${site.url}/icon.svg`,
		telephone: salon.phone,
		priceRange: 'BYN',
		currenciesAccepted: 'BYN',
		paymentAccepted: 'Cash, Credit Card',
		address: {
			'@type': 'PostalAddress',
			streetAddress: address.street,
			addressLocality: address.city,
			addressCountry: 'BY',
		},
		areaServed: {city: address.city, country: 'Belarus'},
		openingHoursSpecification: salon.hours
			.filter((entry) => entry.open !== null && entry.close !== null)
			.map((entry) => ({
				'@type': 'OpeningHoursSpecification',
				dayOfWeek: `https://schema.org/${dayMap[entry.day]}`,
				opens: entry.open,
				closes: entry.close,
			})),
		sameAs: [salon.instagram, bookingUrl, salon.mapUrl],
		foundingDate: '2021',
		slogan: slogans[locale],
		aggregateRating: {
			'@type': 'AggregateRating',
			ratingValue: salon.stats.rating,
			ratingCount: salon.stats.ratingsCount,
			reviewCount: salon.stats.reviewsCount,
			bestRating: 5,
			worstRating: 1,
		},
		hasOfferCatalog: {
			'@type': 'OfferCatalog',
			name: 'Beauty services',
			itemListElement: [
				'Haircuts and styling',
				'Hair colouring',
				'Nails and manicure',
				'Massage',
				'ENDOSPHERES therapy',
			].map((name) => ({'@type': 'Offer', itemOffered: {'@type': 'Service', name}})),
		},
	};
}

/** Canonical URL and hreflang alternates for a locale. */
export function getAlternates(): Record<string, string> {
	return {
		ru: '/ru',
		be: '/be',
		en: '/en',
		'x-default': '/ru',
	};
}
