import type {LocaleCode} from '@/content/types';

/** Price formatting shared by the services and specialist sections. */
export function formatPriceValue(price: number, locale: LocaleCode): string {
	return new Intl.NumberFormat(locale === 'be' ? 'be' : locale).format(price);
}

/**
 * Human readable duration, e.g. "1 ч 30 мин" (ru), "1 г 30 хв" (be),
 * "1 h 30 min" (en). Unit labels come from the message catalogue so every
 * locale keeps its own abbreviations.
 */
export function formatDuration(
	minutes: number | null,
	labels: {hour: string; minute: string},
): string {
	if (!minutes) return '';
	const hours = Math.floor(minutes / 60);
	const rest = minutes % 60;
	const parts: string[] = [];
	if (hours > 0) parts.push(`${hours} ${labels.hour}`);
	if (rest > 0) parts.push(`${rest} ${labels.minute}`);
	return parts.join(' ');
}

/** Locale-aware date formatting for client review dates. */
export function formatReviewDate(isoDate: string, locale: LocaleCode): string {
	const date = new Date(`${isoDate}T12:00:00Z`);
	return new Intl.DateTimeFormat(locale === 'be' ? 'be' : locale, {
		month: 'long',
		year: 'numeric',
		timeZone: 'Europe/Minsk',
	}).format(date);
}
