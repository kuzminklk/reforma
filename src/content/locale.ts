import type {LocaleCode} from './types';

/** Normalises a next-intl locale string to the site's locale union. */
export function toLocaleCode(value: string | undefined | null): LocaleCode {
	return value === 'be' || value === 'en' ? value : 'ru';
}
