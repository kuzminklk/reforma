import {describe, expect, it} from 'vitest';
import {formatDuration, formatPriceValue, formatReviewDate} from '@/lib/format';

describe('formatDuration', () => {
	const ru = {hour: 'ч', minute: 'мин'};

	it('formats hours and minutes', () => {
		expect(formatDuration(90, ru)).toBe('1 ч 30 мин');
		expect(formatDuration(60, ru)).toBe('1 ч');
		expect(formatDuration(45, ru)).toBe('45 мин');
	});

	it('returns an empty string for unknown durations', () => {
		expect(formatDuration(null, ru)).toBe('');
		expect(formatDuration(0, ru)).toBe('');
	});
});

describe('formatPriceValue', () => {
	it('formats integers per locale', () => {
		expect(formatPriceValue(130, 'ru')).toBe('130');
		expect(formatPriceValue(130, 'en')).toBe('130');
	});
});

describe('formatReviewDate', () => {
	it('formats months in Russian', () => {
		expect(formatReviewDate('2026-10-19', 'ru')).toMatch(/октябрь/i);
	});
});
