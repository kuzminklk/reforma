/** Salon profile — contact details, hours and external links. */
import {toLocaleCode} from './locale';

export interface OpeningHours {
	/** Stable day key, translated in the message catalogues. */
	day: 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';
	open: string | null;
	close: string | null;
}

export const salon = {
	name: 'Reforma',
	nameRu: 'Reформа',
	legalName: null,
	phone: '+375 29 265-55-58',
	phoneHref: 'tel:+375292655558',
	instagram: 'https://www.instagram.com/reforma_salon/',
	instagramHandle: '@reforma_salon',
	dikidiShopId: '1901941',
	bookingShortUrl: 'https://dikidi.ru/1901941',
	mapUrl:
		'https://www.google.com/maps/search/?api=1&query=' +
		encodeURIComponent('Волковыск, улица Карла Маркса, 3'),
	address: {
		streetRu: 'ул. Карла Маркса, 3',
		cityRu: 'Волковыск',
		countryRu: 'Беларусь',
		streetBe: 'вул. Карла Маркса, 3',
		cityBe: 'Ваўкавыск',
		countryBe: 'Беларусь',
		streetEn: '3 Karla Marksa St.',
		cityEn: 'Volkovysk',
		countryEn: 'Belarus',
	},
	hours: [
		{day: 'mon', open: '10:00', close: '19:00'},
		{day: 'tue', open: '10:00', close: '19:00'},
		{day: 'wed', open: '10:00', close: '19:00'},
		{day: 'thu', open: '10:00', close: '19:00'},
		{day: 'fri', open: '10:00', close: '19:00'},
		{day: 'sat', open: '10:00', close: '15:00'},
		{day: 'sun', open: null, close: null},
	] satisfies OpeningHours[],
	stats: {
		rating: 5,
		ratingsCount: 179,
		reviewsCount: 81,
	},
	signature: {
		foundedYear: 2021,
		anniversaryYears: 5,
		instagramFollowers: 1918,
		instagramPosts: 200,
		servicesCount: 61,
		transferThresholdByn: 200,
	},
} as const;

/** Public online booking (DIKIDI) link for the requested locale. */
export function getBookingUrl(locale: string): string {
	const prefix = toLocaleCode(locale) === 'en' ? 'en' : 'ru';
	return `https://dikidi.app/${prefix}/profile/reforma_salon_krasoty_${salon.dikidiShopId}/`;
}

/** Public online booking deep link for a single specialist. */
export function getMasterBookingUrl(locale: string, bookingPath: string): string {
	if (toLocaleCode(locale) === 'en') {
		return bookingPath.replace('/ru/', '/en/');
	}
	return bookingPath;
}

export interface AddressParts {
	street: string;
	city: string;
	country: string;
}

export function getAddressParts(locale: string): AddressParts {
	const code = toLocaleCode(locale);
	const street = {
		ru: salon.address.streetRu,
		be: salon.address.streetBe,
		en: salon.address.streetEn,
	};
	const city = {ru: salon.address.cityRu, be: salon.address.cityBe, en: salon.address.cityEn};
	const country = {
		ru: salon.address.countryRu,
		be: salon.address.countryBe,
		en: salon.address.countryEn,
	};
	return {street: street[code], city: city[code], country: country[code]};
}
