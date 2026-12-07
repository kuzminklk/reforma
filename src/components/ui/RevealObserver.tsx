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
		const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
		root.classList.add('js');
		if (nodes.length === 0) return;

		const reveal = (node: HTMLElement) => {
			node.dataset.visible = 'true';
		};

		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const pending = new Set<HTMLElement>();
		let observer: IntersectionObserver | null = null;

		const markRevealed = (node: HTMLElement) => {
			reveal(node);
			pending.delete(node);
			observer?.unobserve(node);
		};

		const revealVisible = () => {
			if (pending.size === 0) return;
			const threshold = window.innerHeight * 1.15;
			for (const node of Array.from(pending)) {
				if (node.getBoundingClientRect().top < threshold) {
					markRevealed(node);
				}
			}
		};

		if (reduced) {
			nodes.forEach(reveal);
		} else {
			// Reveal everything already in or above the viewport before observing the
			// rest, so jumping down the page never leaves blank sections behind.
			const viewportHeight = window.innerHeight;
			for (const node of nodes) {
				const rect = node.getBoundingClientRect();
				if (rect.top < viewportHeight * 1.1) reveal(node);
				else pending.add(node);
			}

			if (pending.size > 0) {
				observer = new IntersectionObserver(
					(entries) => {
						for (const entry of entries) {
							if (
								!entry.isIntersecting &&
								entry.boundingClientRect.top > window.innerHeight * 1.1
							) {
								continue;
							}
							markRevealed(entry.target as HTMLElement);
						}
					},
					{rootMargin: '0px 0px 120px 0px', threshold: 0.01},
				);
				pending.forEach((node) => observer?.observe(node));
			}
		}

		// Scroll progress rail and fast-jump reveal fallback (rAF throttled).
		let frame = 0;
		const updateProgress = () => {
			frame = 0;
			const max = document.documentElement.scrollHeight - window.innerHeight;
			const value = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
			root.style.setProperty('--scroll-progress', value.toFixed(4));
			revealVisible();
		};
		const onScroll = () => {
			if (frame) return;
			frame = window.requestAnimationFrame(updateProgress);
		};
		const onHashChange = () => {
			revealVisible();
			window.requestAnimationFrame(updateProgress);
		};
		const onDocumentClick = (event: MouseEvent) => {
			const target = event.target as HTMLElement | null;
			const anchor = target?.closest<HTMLAnchorElement>('a[href*="#"]');
			if (!anchor || pending.size === 0) return;
			const hashIndex = anchor.href.indexOf('#');
			if (hashIndex === -1) return;
			const id = anchor.href.slice(hashIndex + 1);
			const destination = id ? document.getElementById(id) : null;
			if (!destination) return;
			const destBottom = destination.getBoundingClientRect().bottom;
			for (const node of Array.from(pending)) {
				if (node.getBoundingClientRect().top <= destBottom + 200) {
					markRevealed(node);
				}
			}
		};
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'End' && pending.size > 0) {
				Array.from(pending).forEach(markRevealed);
			}
		};
		updateProgress();
		window.addEventListener('scroll', onScroll, {passive: true});
		window.addEventListener('resize', onScroll);
		window.addEventListener('hashchange', onHashChange);
		document.addEventListener('click', onDocumentClick);
		window.addEventListener('keydown', onKeyDown);

		return () => {
			observer?.disconnect();
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('resize', onScroll);
			window.removeEventListener('hashchange', onHashChange);
			document.removeEventListener('click', onDocumentClick);
			window.removeEventListener('keydown', onKeyDown);
			if (frame) window.cancelAnimationFrame(frame);
		};
	}, []);

	return null;
}
