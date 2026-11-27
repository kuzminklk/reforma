'use client';

import Image from 'next/image';
import {useMemo, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import type {GalleryView} from '@/content';
import type {GalleryCategory} from '@/content/types';
import styles from './GalleryGrid.module.css';
import {Lightbox} from './Lightbox';

export type GalleryFilter = 'all' | GalleryCategory;

export interface GalleryCopy {
	filters: Record<GalleryFilter, string>;
	open: string;
	close: string;
	prev: string;
	next: string;
	/** ICU template `{current} / {total}` from the message catalogue. */
	counter: string;
	/** Accessible name of the filter group (`a11y.galleryFilter`). */
	filterLabel: string;
}

interface GalleryGridProps {
	items: GalleryView[];
	copy: GalleryCopy;
}

const filterOrder: GalleryFilter[] = ['all', 'hair', 'color', 'nails', 'barber', 'kids'];

/** Filter chips, masonry photo wall and the accessible lightbox. */
export function GalleryGrid({items, copy}: GalleryGridProps) {
	const [activeFilter, setActiveFilter] = useState<GalleryFilter>('all');
	const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
	const triggerRef = useRef<HTMLElement | null>(null);

	const counts = useMemo(() => {
		const map: Partial<Record<GalleryCategory, number>> = {};
		for (const item of items) {
			map[item.category] = (map[item.category] ?? 0) + 1;
		}
		return map;
	}, [items]);

	const filtered = useMemo(
		() =>
			activeFilter === 'all' ? items : items.filter((item) => item.category === activeFilter),
		[items, activeFilter],
	);

	const openLightbox = (index: number, trigger: HTMLElement) => {
		triggerRef.current = trigger;
		setLightboxIndex(index);
	};

	const closeLightbox = () => setLightboxIndex(null);

	const showPrev = () =>
		setLightboxIndex((current) =>
			current === null ? null : (current - 1 + filtered.length) % filtered.length,
		);

	const showNext = () =>
		setLightboxIndex((current) => (current === null ? null : (current + 1) % filtered.length));

	return (
		<>
			<div className={styles.filters} role="group" aria-label={copy.filterLabel}>
				{filterOrder.map((filter) => {
					const pressed = filter === activeFilter;
					const count = filter === 'all' ? items.length : (counts[filter] ?? 0);
					return (
						<button
							key={filter}
							type="button"
							className={styles.filter}
							aria-pressed={pressed}
							onClick={() => {
								setActiveFilter(filter);
								setLightboxIndex(null);
							}}
						>
							{copy.filters[filter]}
							<span className={styles.filterCount} aria-hidden="true">
								{count}
							</span>
						</button>
					);
				})}
			</div>

			<ul className={styles.grid}>
				{filtered.map((item, index) => (
					<li key={item.id} className={styles.cell}>
						<button
							type="button"
							className={styles.tile}
							aria-label={`${copy.open}: ${item.caption}`}
							onClick={(event) => openLightbox(index, event.currentTarget)}
						>
							<Image
								src={item.src}
								alt={item.alt}
								width={item.width}
								height={item.height}
								sizes="(max-width: 767px) 50vw, (max-width: 1199px) 33vw, 25vw"
								className={styles.image}
							/>
							<span className={styles.overlay} aria-hidden="true">
								<span className={styles.caption}>{item.caption}</span>
							</span>
						</button>
					</li>
				))}
			</ul>

			{/* Rendered in a portal so the fixed header can never paint over it. */}
			{lightboxIndex !== null && filtered[lightboxIndex]
				? createPortal(
						<Lightbox
							items={filtered}
							index={lightboxIndex}
							copy={copy}
							onClose={closeLightbox}
							onPrev={showPrev}
							onNext={showNext}
							returnFocusTo={triggerRef}
						/>,
						document.body,
					)
				: null}
		</>
	);
}
