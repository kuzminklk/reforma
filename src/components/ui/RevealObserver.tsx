'use client';

import {useEffect} from 'react';

/**
 * Client-side scroll reveal and progress rail. Renders nothing: it marks
 * `[data-reveal]` and `.mask-reveal` elements as visible when they enter the
 * viewport, and keeps `--scroll-progress` in sync for the top rail. Without
 * JavaScript every element stays visible, so the page never depends on it.
 */
export function RevealObserver() {
	useEffect(() => {
		const root = document.documentElement;
		const nodes = Array.from(
			document.querySelectorAll<HTMLElement>('[data-reveal], .mask-reveal'),
		);
		root.classList.add('js');
		if (nodes.length === 0) return;

		const reveal = (node: HTMLElement) => {
			node.dataset.visible = 'true';
		};

		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

		if (reduced) {
			nodes.forEach(reveal);
		} else {
			// Reveal everything already in view before hiding the rest, so there is
			// no flash of hidden content after hydration.
			const viewportHeight = window.innerHeight;
			const pending: HTMLElement[] = [];
			for (const node of nodes) {
				const rect = node.getBoundingClientRect();
				if (rect.top < viewportHeight * 0.94 && rect.bottom > 0) reveal(node);
				else pending.push(node);
			}

			if (pending.length > 0) {
				const observer = new IntersectionObserver(
					(entries) => {
						for (const entry of entries) {
							if (!entry.isIntersecting) continue;
							const node = entry.target as HTMLElement;
							reveal(node);
							observer.unobserve(node);
						}
					},
					{rootMargin: '0px 0px -8% 0px', threshold: 0.08},
				);
				pending.forEach((node) => observer.observe(node));
			}
		}

		// Scroll progress rail (rAF throttled).
		let frame = 0;
		const updateProgress = () => {
			frame = 0;
			const max = document.documentElement.scrollHeight - window.innerHeight;
			const value = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
			root.style.setProperty('--scroll-progress', value.toFixed(4));
		};
		const onScroll = () => {
			if (frame) return;
			frame = window.requestAnimationFrame(updateProgress);
		};
		updateProgress();
		window.addEventListener('scroll', onScroll, {passive: true});
		window.addEventListener('resize', onScroll);

		return () => {
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('resize', onScroll);
			if (frame) window.cancelAnimationFrame(frame);
		};
	}, []);

	return null;
}
