'use client';

import {useEffect, useRef, useState} from 'react';

interface StatCounterProps {
	value: number;
	/** Active site locale, used for digit grouping. */
	locale?: string;
	/** Decimal digits to show (e.g. 1 for "5,0"). */
	decimals?: number;
	suffix?: string;
	prefix?: string;
	className?: string;
}

/**
 * Counts up to `value` once, when the number first enters the viewport.
 * The server renders the final value, so the number is always correct without
 * JavaScript; the animation only kicks in for visitors who allow motion.
 */
export function StatCounter({
	value,
	locale = 'ru',
	decimals = 0,
	suffix = '',
	prefix = '',
	className,
}: StatCounterProps) {
	const ref = useRef<HTMLSpanElement>(null);
	const [display, setDisplay] = useState(value);

	useEffect(() => {
		const node = ref.current;
		if (!node) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		let raf = 0;
		let started = false;

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (!entry.isIntersecting || started) continue;
					started = true;
					observer.disconnect();
					const duration = 1300;
					const start = performance.now();
					const tick = (now: number) => {
						const progress = Math.min(1, (now - start) / duration);
						const eased = 1 - Math.pow(1 - progress, 3);
						setDisplay(value * eased);
						if (progress < 1) raf = window.requestAnimationFrame(tick);
						else setDisplay(value);
					};
					raf = window.requestAnimationFrame(tick);
				}
			},
			{threshold: 0.4},
		);
		observer.observe(node);

		return () => {
			observer.disconnect();
			if (raf) window.cancelAnimationFrame(raf);
		};
	}, [value]);

	const formatted = new Intl.NumberFormat(locale === 'be' ? 'be' : locale, {
		minimumFractionDigits: decimals,
		maximumFractionDigits: decimals,
	}).format(display);

	return (
		<span ref={ref} className={className}>
			{prefix}
			{formatted}
			{suffix}
		</span>
	);
}
