'use client';

import Image from 'next/image';
import {useEffect, useId, useRef} from 'react';
import type {GalleryView} from '@/content';
import {ArrowRight, Close} from '@/components/ui/Icons';
import type {GalleryCopy} from './GalleryGrid';
import styles from './Lightbox.module.css';

interface LightboxProps {
	items: GalleryView[];
	index: number;
	copy: GalleryCopy;
	onClose: () => void;
	onPrev: () => void;
	onNext: () => void;
	/** Jump straight to a position from the thumbnail rail. */
	onGoTo: (index: number) => void;
	/** Thumbnail that opened the lightbox; focus returns here on close. */
	returnFocusTo: {current: HTMLElement | null};
}

/** Format the ICU `{current} / {total}` counter template from the catalogue. */
function formatCounter(template: string, current: number, total: number): string {
	const pad = (value: number) => String(value).padStart(2, '0');
	return template.replace('{current}', pad(current)).replace('{total}', pad(total));
}

/**
 * Accessible portfolio lightbox v2: a dark editorial stage with a thumbnail
 * rail. Modal dialog semantics, Escape/arrow/Home/End keys, Tab focus trap,
 * body scroll lock and focus restored to the opening thumbnail.
 */
export function Lightbox({
	items,
	index,
	copy,
	onClose,
	onPrev,
	onNext,
	onGoTo,
	returnFocusTo,
}: LightboxProps) {
	const dialogRef = useRef<HTMLDivElement>(null);
	const closeRef = useRef<HTMLButtonElement>(null);
	const captionId = useId();
	const counterId = useId();
	const item = items[index];

	// Keep the latest handlers available to the mount-once key listener.
	const handlers = useRef({onClose, onPrev, onNext, onGoTo, total: items.length});

	useEffect(() => {
		handlers.current = {onClose, onPrev, onNext, onGoTo, total: items.length};
	});

	useEffect(() => {
		const bodyStyle = document.body.style;
		const previousOverflow = bodyStyle.overflow;
		const previousPaddingRight = bodyStyle.paddingRight;
		const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
		const returnFocusTarget = returnFocusTo.current;

		bodyStyle.overflow = 'hidden';
		if (scrollbarWidth > 0) bodyStyle.paddingRight = `${scrollbarWidth}px`;
		closeRef.current?.focus();

		const onKeyDown = (event: KeyboardEvent) => {
			const current = handlers.current;

			if (event.key === 'Escape') {
				event.preventDefault();
				current.onClose();
				return;
			}
			if (event.key === 'ArrowLeft') {
				event.preventDefault();
				current.onPrev();
				return;
			}
			if (event.key === 'ArrowRight') {
				event.preventDefault();
				current.onNext();
				return;
			}
			if (event.key === 'Home') {
				event.preventDefault();
				current.onGoTo(0);
				return;
			}
			if (event.key === 'End') {
				event.preventDefault();
				current.onGoTo(current.total - 1);
				return;
			}
			if (event.key !== 'Tab') return;

			const dialog = dialogRef.current;
			if (!dialog) return;
			const focusable = Array.from(
				dialog.querySelectorAll<HTMLElement>(
					'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
				),
			);
			if (focusable.length === 0) return;
			const first = focusable[0];
			const last = focusable[focusable.length - 1];
			const active = document.activeElement;

			if (event.shiftKey && active === first) {
				event.preventDefault();
				last.focus();
			} else if (!event.shiftKey && active === last) {
				event.preventDefault();
				first.focus();
			}
		};

		document.addEventListener('keydown', onKeyDown);

		return () => {
			document.removeEventListener('keydown', onKeyDown);
			bodyStyle.overflow = previousOverflow;
			bodyStyle.paddingRight = previousPaddingRight;
			returnFocusTarget?.focus();
		};
	}, [returnFocusTo]);

	return (
		<div
			className={styles.root}
			data-theme="dark"
			onMouseDown={(event) => {
				if (event.target === event.currentTarget) onClose();
			}}
		>
			<div
				ref={dialogRef}
				role="dialog"
				aria-modal="true"
				aria-labelledby={captionId}
				aria-describedby={counterId}
				className={styles.dialog}
			>
				<div className={styles.top}>
					<p className={styles.counter} id={counterId} aria-live="polite">
						{formatCounter(copy.counter, index + 1, items.length)}
					</p>
					<span className={styles.category}>{copy.filters[item.category]}</span>
					<button
						ref={closeRef}
						type="button"
						className={styles.close}
						onClick={onClose}
						aria-label={copy.close}
					>
						<Close width={20} height={20} />
					</button>
				</div>

				<div className={styles.stage}>
					<button
						type="button"
						className={`${styles.nav} ${styles.navPrev}`}
						onClick={onPrev}
						aria-label={copy.prev}
					>
						<ArrowRight width={20} height={20} />
					</button>

					<div className={styles.figure}>
						<Image
							key={item.id}
							src={item.src}
							alt={item.alt}
							width={item.width}
							height={item.height}
							sizes="(max-width: 900px) 94vw, (max-width: 1400px) 72vw, 62vw"
							className={styles.image}
						/>
					</div>

					<button
						type="button"
						className={`${styles.nav} ${styles.navNext}`}
						onClick={onNext}
						aria-label={copy.next}
					>
						<ArrowRight width={20} height={20} />
					</button>
				</div>

				<div className={styles.bottom}>
					<p className={styles.caption} id={captionId}>
						{item.caption}
					</p>

					<ul className={styles.thumbs}>
						{items.map((thumb, thumbIndex) => (
							<li key={thumb.id} className={styles.thumbCell}>
								<button
									type="button"
									className={styles.thumb}
									aria-label={`${copy.open}: ${thumb.caption}`}
									aria-current={thumbIndex === index ? 'true' : undefined}
									onClick={() => onGoTo(thumbIndex)}
								>
									<Image
										src={thumb.src}
										alt=""
										fill
										sizes="72px"
										className={styles.thumbImage}
									/>
								</button>
							</li>
						))}
					</ul>
				</div>
			</div>
		</div>
	);
}
