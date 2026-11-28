'use client';

import Image from 'next/image';
import {useEffect, useRef} from 'react';

interface ParallaxMediaProps {
	src: string;
	alt: string;
	width: number;
	height: number;
	/** Vertical drift in pixels across the viewport pass. */
	strength?: number;
	sizes?: string;
	priority?: boolean;
	className?: string;
	imageClassName?: string;
}

/**
 * Subtle scroll parallax for editorial imagery: the inner picture drifts and
 * is slightly over-scaled, while the frame stays fixed. Disabled when the
 * visitor prefers reduced motion.
 */
export function ParallaxMedia({
	src,
	alt,
	width,
	height,
	strength = 46,
	sizes = '100vw',
	priority = false,
	className,
	imageClassName,
}: ParallaxMediaProps) {
	const frameRef = useRef<HTMLDivElement>(null);
	const imageRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const frame = frameRef.current;
		const inner = imageRef.current;
		if (!frame || !inner) return;

		let raf = 0;
		const update = () => {
			raf = 0;
			const rect = frame.getBoundingClientRect();
			const viewport = window.innerHeight || 1;
			// -1 (below viewport) → 1 (above viewport)
			const progress =
				(rect.top + rect.height / 2 - viewport / 2) / (viewport / 2 + rect.height / 2);
			const offset = Math.max(-1.2, Math.min(1.2, progress)) * strength;
			inner.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0) scale(1.08)`;
		};
		const onScroll = () => {
			if (raf) return;
			raf = window.requestAnimationFrame(update);
		};
		update();
		window.addEventListener('scroll', onScroll, {passive: true});
		window.addEventListener('resize', onScroll);
		return () => {
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('resize', onScroll);
			if (raf) window.cancelAnimationFrame(raf);
		};
	}, [strength]);

	return (
		<div ref={frameRef} className={['parallax', className].filter(Boolean).join(' ')}>
			<div ref={imageRef} className="parallax__inner">
				<Image
					src={src}
					alt={alt}
					width={width}
					height={height}
					sizes={sizes}
					priority={priority}
					className={imageClassName}
				/>
			</div>
		</div>
	);
}
