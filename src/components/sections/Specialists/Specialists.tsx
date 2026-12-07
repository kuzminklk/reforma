import Image from 'next/image';
import type {ReactNode} from 'react';
import {getLocale, getTranslations} from 'next-intl/server';
import {getSpecialists} from '@/content';
import {specialistAtmosphere} from '@/content/images';
import type {ImageRef} from '@/content/images';
import {getMasterBookingUrl} from '@/content/salon';
import type {LocaleCode} from '@/content/types';
import {sectionIds} from '@/lib/site';
import {ArrowUpRight} from '@/components/ui/Icons';
import {Reveal} from '@/components/ui/Reveal';
import {SectionHeading} from '@/components/ui/SectionHeading';
import {Stars} from '@/components/ui/Stars';
import styles from './Specialists.module.css';

const DIKIDI_BASE = 'https://dikidi.app';

/**
 * Per-card photo object-position crops: keep faces in frame and trim baked-in
 * Instagram captions from the source photography inside uniform 3:4 frames.
 */
const photoClasses = [
	styles.photo0,
	styles.photo1,
	styles.photo2,
	styles.photo3,
	styles.photo4,
	styles.photo5,
];

/** Still-life atmosphere imagery for specialists without verified work photos. */
const atmosphereById: Record<string, ImageRef> = {
	'inna-zhurko': specialistAtmosphere.endospheres,
	'raman-slezniak': specialistAtmosphere.massage,
};

/** Renders the localized title with its last word as a serif-italic rose accent. */
function accentLastWord(title: string): ReactNode {
	const words = title.trim().split(/\s+/);
	if (words.length === 1) return <em>{words[0]}</em>;
	return (
		<>
			{words.slice(0, -1).join(' ')} <em>{words[words.length - 1]}</em>
		</>
	);
}

/** Absolute DIKIDI deep link — the content seed stores a root-relative path. */
function getAbsoluteMasterUrl(locale: LocaleCode, bookingPath: string): string {
	return `${DIKIDI_BASE}${getMasterBookingUrl(locale, bookingPath)}`;
}

/**
 * Team: Silke-inspired "Meet the Artists" 3-column grid on pure white with
 * 3:4 portrait frames, bottom-left overlaid name & role, honest captions below
 * real work images, and quiet hairline rating/booking rows.
 */
export default async function Specialists() {
	const locale = (await getLocale()) as LocaleCode;
	const t = await getTranslations('specialists');
	const tCommon = await getTranslations('common');
	const tA11y = await getTranslations('a11y');
	const specialists = getSpecialists(locale);
	const ratingFormat = new Intl.NumberFormat(locale, {
		minimumFractionDigits: 1,
		maximumFractionDigits: 1,
	});

	return (
		<section
			id={sectionIds.team}
			className="section section--white"
			aria-labelledby="team-title"
		>
			<div className="container">
				<div className={styles.head}>
					<Reveal delay={40}>
						<SectionHeading
							id="team-title"
							index="03"
							label={t('label')}
							title={accentLastWord(t('title'))}
							lead={t('lead')}
							aside={tCommon('specialistsCount')}
							align="center"
						/>
					</Reveal>
				</div>

				<ul className={styles.cards}>
					{specialists.map((specialist, index) => {
						const hasRealWork = specialist.workImage !== null;
						const visual = specialist.workImage ?? atmosphereById[specialist.id];
						const altText = hasRealWork
							? `${specialist.name} — ${t('worksLabel')}`
							: `${specialist.name} — ${specialist.role}`;

						return (
							<li key={specialist.id} className={styles.cell}>
								<Reveal delay={60 + index * 55} className={styles.reveal}>
									<article className={styles.card}>
										<figure className={styles.mediaFigure}>
											<div
												className={`image-frame image-zoom ${styles.photo} ${photoClasses[index]}`}
											>
												{visual ? (
													<Image
														src={visual.src}
														alt={altText}
														width={visual.width}
														height={visual.height}
														sizes="(max-width: 679px) 92vw, (max-width: 1023px) 46vw, 30vw"
													/>
												) : null}
												<span
													className={styles.photoScrim}
													aria-hidden="true"
												/>
												<div className={styles.overlayIdentity}>
													<h3 className={styles.name}>
														{specialist.name}
													</h3>
													<p className={styles.role}>
														{specialist.role}
														{hasRealWork ? ` · ${t('worksLabel')}` : ''}
													</p>
												</div>
											</div>
										</figure>

										<div className={styles.body}>
											<p className={styles.bio}>{specialist.bio}</p>

											<p
												className={styles.specialties}
												aria-label={t('specialtiesLabel')}
											>
												{specialist.specialties.join(' · ')}
											</p>

											<div className={styles.footer}>
												<div className={styles.rating}>
													{specialist.reviewsCount > 0 ? (
														<>
															<Stars rating={specialist.rating} />
															<span className="visually-hidden">
																{t('rating')}:{' '}
															</span>
															<span className={styles.ratingValue}>
																{ratingFormat.format(
																	specialist.rating,
																)}
															</span>
															<span className={styles.ratingCount}>
																{t('reviewsCount', {
																	count: specialist.reviewsCount,
																})}
															</span>
														</>
													) : (
														<span className={styles.noReviews}>
															{t('noReviews')}
														</span>
													)}
												</div>

												<a
													className={`link-underline ${styles.bookLink}`}
													href={getAbsoluteMasterUrl(
														locale,
														specialist.bookingPath,
													)}
													target="_blank"
													rel="noopener noreferrer"
												>
													<span>{t('bookLabel')}</span>
													<ArrowUpRight
														width={14}
														height={14}
														aria-hidden="true"
													/>
													<span className="visually-hidden">
														{' '}
														— {specialist.name}. {tA11y('external')}
													</span>
												</a>
											</div>
										</div>
									</article>
								</Reveal>
							</li>
						);
					})}
				</ul>

				<Reveal delay={200}>
					<p className={styles.note}>{t('note')}</p>
				</Reveal>
			</div>
		</section>
	);
}
