'use client';

import {useEffect, useRef} from 'react';

/**
 * Client-side scroll reveal. Renders nothing: it marks `[data-reveal]`
 * elements as visible when they intersect the viewport, which drives the CSS
 * transition defined in `src/styles/base.css`. Without JavaScript every
 * element stays visible, so the page never depends on this enhancement.
 */
export function RevealObserver() {
	const started = useRef(false);

	useEffect(() => {
		if (started.current) return;
		started.current = true;

		const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
		if (nodes.length === 0) return;

		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			nodes.forEach((node) => {
				node.dataset.visible = 'true';
			});
			return;
		}

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (!entry.isIntersecting) continue;
					const node = entry.target as HTMLElement;
					node.dataset.visible = 'true';
					observer.unobserve(node);
				}
			},
			{rootMargin: '0px 0px -10% 0px', threshold: 0.1},
		);

		nodes.forEach((node) => observer.observe(node));
		return () => observer.disconnect();
	}, []);

	return null;
}
