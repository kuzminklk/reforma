'use client';

import Image from 'next/image';
import {useMemo, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import type {CSSProperties} from 'react';
import type {GalleryView} from '@/content';
import type {GalleryCategory} from '@/content/types';
import {ArrowUpRight} from '@/components/ui/Icons';
import {Lightbox} from './Lightbox';
import styles from './GalleryGrid.module.css';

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

const FILTER_ORDER: GalleryFilter[] = ['all', 'hair', 'color', 'nails', 'barber', 'kids', 'brows'];

/**
 * Curated crop ratios for the magazine wall. Mirrors the sixteen gallery items
 * by their stable order, so a work keeps the same proportion whichever filter
 * is active — portrait crops for faces, squarer crops for detail shots.
 */
const RATIOS = [
	'4 / 5',
	'1 / 1',
	'3 / 4',
	'4 / 5',
	'2 / 3',
	'3 / 4',
	'1 / 1',
	'4 / 5',
	'2 / 3',
	'3 / 4',
	'1 / 1',
	'4 / 5',
	'3 / 4',
	'2 / 3',
	'4 / 5',
	'1 / 1',
];

const TILE_SIZES =
	'(max-width: 599px) 48vw, (max-width: 899px) 32vw, (max-width: 1199px) 32vw, (max-width: 1599px) 24vw, 21vw';

const padIndex = (value: number) => String(value).padStart(2, '0');

/**
 * Filter chips, the editorial photo wall and the portaled lightbox. Keeps only
 * the interactive state; every string and image arrives from the server.
 */
export function GalleryGrid({items, copy}: GalleryGridProps) {
	const [activeFilter, setActiveFilter] = useState<GalleryFilter>('all');
	const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
	const triggerRef = useRef<HTMLElement | null>(null);

	const ratios = useMemo(() => {
		const map = new Map<string, string>();
		items.forEach((item, index) => {
			map.set(item.id, RATIOS[index % RATIOS.length]);
		});
		return map;
	}, [items]);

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

	const goTo = (index: number) => {
		if (index < 0 || index >= filtered.length) return;
		setLightboxIndex(index);
	};

	return (
		<>
			<div className={styles.bar}>
				<div className={styles.filters} role="group" aria-label={copy.filterLabel}>
					{FILTER_ORDER.map((filter) => {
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
								<span className={styles.filterLabel}>{copy.filters[filter]}</span>
								<span className={styles.filterCount} aria-hidden="true">
									{count}
								</span>
							</button>
						);
					})}
				</div>

				{/* Decorative filtered-count read-out, e.g. 06 / 16. */}
				<p className={styles.readout} aria-hidden="true">
					<span className={styles.readoutCurrent}>{padIndex(filtered.length)}</span>
					<span className={styles.readoutSlash}>/</span>
					<span>{padIndex(items.length)}</span>
				</p>
			</div>

			<ul className={styles.grid} key={activeFilter}>
				{filtered.map((item, index) => (
					<li
						key={item.id}
						className={styles.cell}
						style={{'--i': `${Math.min(index, 11) * 32}ms`} as CSSProperties}
					>
						<button
							type="button"
							className={`${styles.tile} image-zoom`}
							aria-label={`${copy.open}: ${item.caption}`}
							onClick={(event) => openLightbox(index, event.currentTarget)}
						>
							<span
								className={styles.media}
								style={{aspectRatio: ratios.get(item.id)}}
							>
								<Image
									src={item.src}
									alt={item.alt}
									fill
									sizes={TILE_SIZES}
									className={styles.image}
								/>
							</span>

							<span className={`image-tint ${styles.tint}`} aria-hidden="true" />
							<span className={styles.index} aria-hidden="true">
								{padIndex(index + 1)}
							</span>
							<span className={styles.hint} aria-hidden="true">
								<ArrowUpRight width={16} height={16} />
							</span>

							<span className={styles.overlay} aria-hidden="true">
								<span className={styles.category}>
									{copy.filters[item.category]}
								</span>
								<span className={styles.caption}>{item.caption}</span>
							</span>
						</button>
					</li>
				))}
			</ul>

			{/* Portaled to <body> so the fixed header can never paint over it. */}
			{lightboxIndex !== null && filtered[lightboxIndex]
				? createPortal(
						<Lightbox
							items={filtered}
							index={lightboxIndex}
							copy={copy}
							onClose={closeLightbox}
							onPrev={showPrev}
							onNext={showNext}
							onGoTo={goTo}
							returnFocusTo={triggerRef}
						/>,
						document.body,
					)
				: null}
		</>
	);
}
