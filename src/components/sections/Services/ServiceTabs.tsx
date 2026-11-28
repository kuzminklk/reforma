'use client';

import Image from 'next/image';
import {useId, useRef, useState} from 'react';
import type {KeyboardEvent} from 'react';
import {ArrowUpRight, Clock} from '@/components/ui/Icons';
import type {ImageRef} from '@/content/images';
import styles from './Services.module.css';

export interface ServiceTabRow {
	id: string;
	name: string;
	/** Localized duration through `formatDuration`; empty when unknown. */
	duration: string;
	price: string;
	priceFrom: boolean;
	free: boolean;
}

export interface ServiceTabCategory {
	id: string;
	title: string;
	lead: string;
	count: number;
	/** Localized ICU plural of the service count, e.g. "12 услуг". */
	countLabel: string;
	/** Lowest paid price as a localized number; `null` when the whole group is free. */
	minPrice: string | null;
	image: ImageRef;
	rows: ServiceTabRow[];
}

export interface ServiceTabsCopy {
	tabsLabel: string;
	durationLabel: string;
	bookLabel: string;
	fromLabel: string;
	freeLabel: string;
	currencyLabel: string;
	externalLabel: string;
}

interface ServiceTabsProps {
	categories: ServiceTabCategory[];
	copy: ServiceTabsCopy;
	bookingUrl: string;
}

const pad = (value: number) => String(value).padStart(2, '0');

/**
 * The photography cards ARE the WAI-ARIA tablist — one control set instead of
 * a card row plus a duplicate pill strip. `aria-selected`, `aria-controls` and
 * roving `tabindex` are exposed on each card and only the active category's
 * rows are mounted, so the DOM stays light while every `aria-controls` target
 * still exists.
 */
export function ServiceTabs({categories, copy, bookingUrl}: ServiceTabsProps) {
	const baseId = useId();
	const [activeIndex, setActiveIndex] = useState(0);
	const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

	const tabId = (categoryId: string) => `${baseId}-tab-${categoryId}`;
	const panelId = (categoryId: string) => `${baseId}-panel-${categoryId}`;

	const selectTab = (index: number) => {
		const next = (index + categories.length) % categories.length;
		setActiveIndex(next);
		tabRefs.current[next]?.focus();
	};

	const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
		switch (event.key) {
			case 'ArrowRight':
			case 'ArrowDown':
				event.preventDefault();
				selectTab(index + 1);
				break;
			case 'ArrowLeft':
			case 'ArrowUp':
				event.preventDefault();
				selectTab(index - 1);
				break;
			case 'Home':
				event.preventDefault();
				selectTab(0);
				break;
			case 'End':
				event.preventDefault();
				selectTab(categories.length - 1);
				break;
			default:
				break;
		}
	};

	return (
		<div>
			<div
				role="tablist"
				aria-label={copy.tabsLabel}
				aria-orientation="horizontal"
				className={styles.tabCards}
			>
				{categories.map((category, index) => {
					const selected = index === activeIndex;
					return (
						<button
							key={category.id}
							ref={(node) => {
								tabRefs.current[index] = node;
							}}
							type="button"
							role="tab"
							id={tabId(category.id)}
							aria-selected={selected}
							aria-controls={panelId(category.id)}
							tabIndex={selected ? 0 : -1}
							className={styles.tabCard}
							onClick={() => setActiveIndex(index)}
							onKeyDown={(event) => handleKeyDown(event, index)}
						>
							<span className={styles.tabMedia} data-cat={category.id}>
								<Image
									src={category.image.src}
									alt=""
									width={category.image.width}
									height={category.image.height}
									sizes="(min-width: 1240px) 19vw, (max-width: 640px) 74vw, 16.5rem"
								/>
								<span className={styles.tabShade} aria-hidden="true" />
								<span className={styles.tabIndex} aria-hidden="true">
									{pad(index + 1)}
								</span>
								<span className={styles.tabArrow} aria-hidden="true">
									<ArrowUpRight width={15} height={15} />
								</span>
							</span>

							<span className={styles.tabBody}>
								<span className={styles.tabTitle}>{category.title}</span>
								<span className={styles.tabLead}>{category.lead}</span>
								<span className={styles.tabMeta}>
									<span className={styles.tabCount}>{category.countLabel}</span>
									<span className={styles.tabPrice}>
										{category.minPrice === null ? (
											copy.freeLabel
										) : (
											<>
												{copy.fromLabel} <b>{category.minPrice}</b>{' '}
												{copy.currencyLabel}
											</>
										)}
									</span>
								</span>
							</span>
						</button>
					);
				})}
			</div>

			{categories.map((category, index) => (
				<div
					key={category.id}
					role="tabpanel"
					id={panelId(category.id)}
					aria-labelledby={tabId(category.id)}
					hidden={index !== activeIndex}
					className={styles.panelWrap}
				>
					{index === activeIndex ? (
						<div key={category.id} className={`card-soft ${styles.panel}`}>
							<div className={styles.panelHead}>
								<h3 className={styles.panelTitle}>
									<span className={styles.panelIndex} aria-hidden="true">
										{pad(index + 1)}
									</span>
									<span>{category.title}</span>
								</h3>
								<p className={`serif ${styles.panelLead}`}>{category.lead}</p>
							</div>

							<ul className={styles.list}>
								{category.rows.map((row, rowIndex) => (
									<li key={row.id} className={styles.item}>
										<a
											className={styles.row}
											href={bookingUrl}
											target="_blank"
											rel="noopener noreferrer"
										>
											<span className={styles.rowIndex} aria-hidden="true">
												{pad(rowIndex + 1)}
											</span>
											<span className={styles.rowMain}>
												<span className={styles.rowName}>{row.name}</span>
												{row.duration ? (
													<span className={styles.rowDuration}>
														<Clock aria-hidden="true" />
														<span className="visually-hidden">
															{copy.durationLabel}:{' '}
														</span>
														{row.duration}
													</span>
												) : null}
											</span>
											<span className={styles.rowLeader} aria-hidden="true" />
											<span className={styles.rowPrice}>
												{row.free ? (
													<span className={styles.rowFree}>
														{copy.freeLabel}
													</span>
												) : (
													<>
														{row.priceFrom ? (
															<span className={styles.rowFrom}>
																{copy.fromLabel}
															</span>
														) : null}
														<span className={styles.rowValue}>
															{row.price}
														</span>
														<span className={styles.rowCurrency}>
															{copy.currencyLabel}
														</span>
													</>
												)}
												<ArrowUpRight
													className={styles.rowArrow}
													aria-hidden="true"
													width={14}
													height={14}
												/>
											</span>
											<span className="visually-hidden">
												{' '}
												— {copy.bookLabel}, {copy.externalLabel}
											</span>
										</a>
									</li>
								))}
							</ul>
						</div>
					) : null}
				</div>
			))}
		</div>
	);
}
