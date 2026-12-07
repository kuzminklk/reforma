'use client';

import Image from 'next/image';
import {useId, useRef, useState} from 'react';
import type {KeyboardEvent} from 'react';
import {ArrowUpRight} from '@/components/ui/Icons';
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
	mistTitle: string;
	scriptAccent: string;
	menuLead: string;
}

interface ServiceTabsProps {
	categories: ServiceTabCategory[];
	copy: ServiceTabsCopy;
	bookingUrl: string;
}

const pad = (value: number) => String(value).padStart(2, '0');

/**
 * Silke-inspired interactive service showcase:
 * - 3 horizontal white highlight cards (first 3 categories) that jump into the menu
 * - Full-width warm champagne "We Offer" tablist rows with active thumbnail reveal
 * - Crisp white spa-menu price panel underneath
 */
export function ServiceTabs({categories, copy, bookingUrl}: ServiceTabsProps) {
	const baseId = useId();
	const [activeIndex, setActiveIndex] = useState(0);
	const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
	const menuRef = useRef<HTMLDivElement>(null);

	const tabId = (categoryId: string) => `${baseId}-tab-${categoryId}`;
	const panelId = (categoryId: string) => `${baseId}-panel-${categoryId}`;

	const selectTab = (index: number, focus = true) => {
		const next = (index + categories.length) % categories.length;
		setActiveIndex(next);
		if (focus) tabRefs.current[next]?.focus();
	};

	const jumpToCategory = (index: number) => {
		setActiveIndex(index);
		menuRef.current?.scrollIntoView({behavior: 'smooth', block: 'start'});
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

	const pillars = categories.slice(0, 3);

	return (
		<>
			<div className={styles.pillarsContainer}>
				<div className="container">
					<div className={styles.pillars}>
						{pillars.map((pillar, index) => (
							<button
								key={pillar.id}
								type="button"
								className={`${styles.pillar} image-zoom`}
								onClick={() => jumpToCategory(index)}
							>
								<span className={styles.pillarBody}>
									<span className={styles.pillarTag}>{pillar.countLabel}</span>
									<span className={styles.pillarTitle}>{pillar.title}</span>
									<span className={styles.pillarLead}>{pillar.lead}</span>
									<span className={styles.pillarArrow} aria-hidden="true">
										<ArrowUpRight width={14} height={14} />
									</span>
								</span>
								<span className={styles.pillarMedia} data-cat={pillar.id}>
									<Image
										src={pillar.image.src}
										alt=""
										width={pillar.image.width}
										height={pillar.image.height}
										sizes="(max-width: 1023px) 46vw, 18vw"
									/>
									<span className={styles.pillarFade} aria-hidden="true" />
								</span>
							</button>
						))}
					</div>
				</div>
			</div>

			<div ref={menuRef} id="services-menu" className={styles.champagneBand}>
				<div className="container">
					<div className={styles.offerHead}>
						<span className={`mist-word ${styles.mist}`} aria-hidden="true">
							{copy.mistTitle}
						</span>
						<span className={`script ${styles.offerScript}`} aria-hidden="true">
							{copy.scriptAccent}
						</span>
						<p className={styles.offerLead}>{copy.menuLead}</p>
					</div>

					<div
						role="tablist"
						aria-label={copy.tabsLabel}
						aria-orientation="vertical"
						className={styles.offerList}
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
									className={styles.offerRow}
									onClick={() => setActiveIndex(index)}
									onKeyDown={(event) => handleKeyDown(event, index)}
								>
									<span className={styles.offerMain}>
										{selected ? (
											<span
												className={styles.offerThumb}
												data-cat={category.id}
											>
												<Image
													src={category.image.src}
													alt=""
													width={category.image.width}
													height={category.image.height}
													sizes="160px"
												/>
											</span>
										) : null}

										<span className={styles.offerText}>
											<span className={styles.offerTitleRow}>
												<span
													className={styles.offerIndex}
													aria-hidden="true"
												>
													{pad(index + 1)}
												</span>
												<span className={styles.offerTitle}>
													{category.title}
												</span>
											</span>
											<span className={styles.offerDesc}>
												{category.lead}
											</span>
										</span>
									</span>

									<span className={styles.offerMeta}>
										<span className={styles.offerBadge}>
											{category.minPrice === null
												? copy.freeLabel
												: `${copy.fromLabel} ${category.minPrice} ${copy.currencyLabel}`}
											{' · '}
											{category.countLabel}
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
								<div key={category.id} className={styles.panel}>
									<div className={styles.panelHead}>
										<h3 className={styles.panelTitle}>
											<span className={styles.panelIndex} aria-hidden="true">
												{pad(index + 1)}
											</span>
											<span>{category.title}</span>
										</h3>
										<p className={`serif ${styles.panelLead}`}>
											{category.lead}
										</p>
									</div>

									<ul className={styles.list}>
										{category.rows.map((row) => (
											<li key={row.id} className={styles.item}>
												<a
													className={styles.row}
													href={bookingUrl}
													target="_blank"
													rel="noopener noreferrer"
												>
													<span className={styles.rowMain}>
														<span className={styles.rowName}>
															{row.name}
														</span>
														{row.duration ? (
															<span className={styles.rowDuration}>
																<span className="visually-hidden">
																	{copy.durationLabel}:{' '}
																</span>
																{row.duration}
															</span>
														) : null}
													</span>
													<span className={styles.rowPrice}>
														{row.free ? (
															<span className={styles.rowFree}>
																{copy.freeLabel}
															</span>
														) : (
															<>
																{row.priceFrom ? (
																	<span
																		className={styles.rowFrom}
																	>
																		{copy.fromLabel}
																	</span>
																) : null}
																<span className={styles.rowValue}>
																	{row.price}
																</span>
																<span
																	className={styles.rowCurrency}
																>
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
			</div>
		</>
	);
}
