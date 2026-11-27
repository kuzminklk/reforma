'use client';

import {useEffect} from 'react';

/**
 * Client-side scroll reveal. Renders nothing: it marks `[data-reveal]`
 * elements as visible when they intersect the viewport, which drives the CSS
 * transition defined in `src/styles/base.css`. Without JavaScript every
 * element stays visible, so the page never depends on this enhancement.
 */
export function RevealObserver() {
	useEffect(() => {
		// Enable the CSS reveal styles only after hydration: without JavaScript
		// every element stays visible, so the page never depends on this script.
		const root = document.documentElement;
		const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
		if (nodes.length === 0) return;
		root.classList.add('js');

		const reveal = (node: HTMLElement) => {
			node.dataset.visible = 'true';
		};

		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			nodes.forEach(reveal);
			return;
		}

		// Reveal everything already in view before hiding the rest, so there is
		// no flash of hidden content after hydration.
		const viewportHeight = window.innerHeight;
		const pending: HTMLElement[] = [];
		for (const node of nodes) {
			const rect = node.getBoundingClientRect();
			if (rect.top < viewportHeight * 0.92 && rect.bottom > 0) reveal(node);
			else pending.push(node);
		}
		if (pending.length === 0) return;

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

		pending.forEach((node) => observer.observe(node));
		return () => observer.disconnect();
	}, []);

	return null;
}
