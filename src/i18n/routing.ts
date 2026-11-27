import {defineRouting} from 'next-intl/routing';

export const locales = ['ru', 'be', 'en'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'ru';

export const localeNames: Record<Locale, {native: string; short: string; htmlLang: string}> = {
	ru: {native: 'Русский', short: 'RU', htmlLang: 'ru'},
	be: {native: 'Беларуская', short: 'BE', htmlLang: 'be'},
	en: {native: 'English', short: 'EN', htmlLang: 'en'},
};

export const routing = defineRouting({
	locales,
	defaultLocale,
	localePrefix: 'always',
	localeCookie: false,
	alternateLinks: true,
});
