'use client';

import {useEffect, useRef, useState} from 'react';

interface StatCounterProps {
	value: number;
	/** Decimal digits to show (e.g. 1 for "5,0"). */
	decimals?: number;
	suffix?: string;
	prefix?: string;
	className?: string;
}

/**
 * Counts up to `value` once, when the number first enters the viewport.
 * Under reduced motion the final value is rendered immediately.
 */
export function StatCounter({value, decimals = 0, suffix = '', prefix = '', className}: StatCounterProps) {
	const ref = useRef<HTMLSpanElement>(null);
	const [display, setDisplay] = useState(0);

	useEffect(() => {
		const node = ref.current;
		if (!node) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			setDisplay(value);
			return;
		}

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
						if (progress < 1) window.requestAnimationFrame(tick);
						else setDisplay(value);
					};
					window.requestAnimationFrame(tick);
				}
			},
			{threshold: 0.4},
		);
		observer.observe(node);
		return () => observer.disconnect();
	}, [value]);

	const formatted = new Intl.NumberFormat('ru-RU', {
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
