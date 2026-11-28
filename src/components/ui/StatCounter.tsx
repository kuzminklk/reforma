'use client';

import {useEffect, useRef, useState} from 'react';

interface StatCounterProps {
	value: number;
	/** Final display string, formatted on the server for the active locale. */
	formatted: string;
	/** Active site locale, used for the in-flight animation frames. */
	locale?: string;
	/** Decimal digits shown while animating. */
	decimals?: number;
	className?: string;
}

/**
 * Counts up to `value` once, when the number first enters the viewport. The
 * server-rendered `formatted` string is the initial React state and the final
 * animation frame, so hydration never mismatches even when the browser has a
 * different ICU build than the server. Without JavaScript (and under reduced
 * motion) the correct final value is simply shown.
 */
export function StatCounter({
	value,
	formatted,
	locale = 'ru',
	decimals = 0,
	className,
}: StatCounterProps) {
	const ref = useRef<HTMLSpanElement>(null);
	const [display, setDisplay] = useState(formatted);

	useEffect(() => {
		const node = ref.current;
		if (!node) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		let raf = 0;
		let started = false;

		const formatClient = (input: number) =>
			new Intl.NumberFormat(locale === 'be' ? 'be' : locale, {
				minimumFractionDigits: decimals,
				maximumFractionDigits: decimals,
			}).format(input);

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
						if (progress < 1) {
							const eased = 1 - Math.pow(1 - progress, 3);
							setDisplay(formatClient(value * eased));
							raf = window.requestAnimationFrame(tick);
						} else {
							setDisplay(formatted);
						}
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
	}, [value, formatted, locale, decimals]);

	return (
		<span ref={ref} className={className}>
			{display}
		</span>
	);
}
