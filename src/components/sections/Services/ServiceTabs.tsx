'use client';

import {useId, useRef, useState} from 'react';
import type {KeyboardEvent} from 'react';
import {ArrowUpRight} from '@/components/ui/Icons';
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
	rows: ServiceTabRow[];
}

export interface ServiceTabsCopy {
	tabsLabel: string;
	durationLabel: string;
	bookLabel: string;
	fromLabel: string;
	freeLabel: string;
	currencyLabel: string;
}

interface ServiceTabsProps {
	categories: ServiceTabCategory[];
	copy: ServiceTabsCopy;
	bookingUrl: string;
}

/**
 * Accessible category tabs for the price list. Only the active category's rows
 * are mounted (the spec keeps the DOM light), while every tab keeps a valid
 * `aria-controls` target. Arrow keys, Home and End move the selection.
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
			<div role="tablist" aria-label={copy.tabsLabel} className={styles.tabList}>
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
							className={styles.tab}
							onClick={() => setActiveIndex(index)}
							onKeyDown={(event) => handleKeyDown(event, index)}
						>
							<span>{category.title}</span>
							<span className={styles.tabCount} aria-hidden="true">
								{category.count}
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
					className={styles.panel}
				>
					{index === activeIndex ? (
						<div className={styles.panelInner}>
							<p className={`serif ${styles.categoryLead}`}>{category.lead}</p>
							<ul className={styles.list}>
								{category.rows.map((row) => (
									<li key={row.id} className={styles.listItem}>
										<a
											className={styles.row}
											href={bookingUrl}
											target="_blank"
											rel="noopener noreferrer"
										>
											<span className={styles.rowMain}>
												<span className={styles.name}>{row.name}</span>
												{row.duration ? (
													<span className={styles.duration}>
														<span className="visually-hidden">
															{copy.durationLabel}:{' '}
														</span>
														{row.duration}
													</span>
												) : null}
											</span>
											<span className={styles.rowPrice}>
												{row.free ? (
													<span className={styles.free}>
														{copy.freeLabel}
													</span>
												) : (
													<>
														{row.priceFrom ? (
															<span className={styles.from}>
																{copy.fromLabel}
															</span>
														) : null}
														<span className={styles.price}>
															{row.price}
														</span>
														<span className={styles.currency}>
															{copy.currencyLabel}
														</span>
													</>
												)}
											</span>
											<ArrowUpRight
												className={styles.rowArrow}
												width={15}
												height={15}
											/>
											<span className="visually-hidden">
												{' '}
												— {copy.bookLabel}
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
