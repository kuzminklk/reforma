import Image from 'next/image';
import type {ReactNode} from 'react';
import {getLocale, getTranslations} from 'next-intl/server';
import {getSpecialists} from '@/content';
import {getMasterBookingUrl} from '@/content/salon';
import type {LocaleCode} from '@/content/types';
import {sectionIds} from '@/lib/site';
import {Button} from '@/components/ui/Button';
import {Reveal} from '@/components/ui/Reveal';
import {SectionHeading} from '@/components/ui/SectionHeading';
import {Stars} from '@/components/ui/Stars';
import styles from './Specialists.module.css';

const DIKIDI_BASE = 'https://dikidi.app';

/**
 * Per-card photo crops. The team grid alternates square, portrait and landscape
 * frames for a magazine rhythm; specific object positions keep faces in frame
 * and trim the baked-in Instagram captions from the source photography.
 */
const photoClasses = [
	styles.photo0,
	styles.photo1,
	styles.photo2,
	styles.photo3,
	styles.photo4,
	styles.photo5,
];

/** Two-letter monogram from the master's name, rendered in the script font. */
function getMonogram(name: string): string {
	return name
		.trim()
		.split(/\s+/)
		.map((part) => part.charAt(0))
		.join('')
		.slice(0, 2)
		.toUpperCase();
}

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

/** Team: six editorial work cards with rating and per-master booking links. */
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
			className="section section--sand"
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
					{specialists.map((specialist, index) => (
						<li key={specialist.id} className={styles.cell}>
							<Reveal delay={60 + index * 55} className={styles.reveal}>
								<article className={`card-soft ${styles.card}`}>
									{specialist.workImage ? (
										<div
											className={`image-frame image-zoom ${styles.photo} ${photoClasses[index]}`}
										>
											<Image
												src={specialist.workImage.src}
												alt={`${specialist.name} — ${t('worksLabel')}`}
												width={specialist.workImage.width}
												height={specialist.workImage.height}
												sizes="(max-width: 679px) 92vw, (max-width: 1159px) 46vw, 31vw"
											/>
											<span className="image-rose-tint" aria-hidden="true" />
											<span className="image-tint" aria-hidden="true" />
											<span className={styles.worksTag}>
												{t('worksLabel')}
											</span>
										</div>
									) : (
										<div
											className={`${styles.photo} ${styles.photoMask} ${photoClasses[index]}`}
											role="img"
											aria-label={`${specialist.name} — ${specialist.role}`}
										>
											<span className={styles.maskScript} aria-hidden="true">
												{getMonogram(specialist.name)}
											</span>
											<span className={styles.maskNote} aria-hidden="true">
												Reforma
											</span>
										</div>
									)}

									<div className={styles.body}>
										<header className={styles.cardHead}>
											<div className={styles.identity}>
												<p className={styles.role}>{specialist.role}</p>
												<h3 className={styles.name}>{specialist.name}</h3>
											</div>
											<span className={styles.monogram} aria-hidden="true">
												{getMonogram(specialist.name)}
											</span>
										</header>

										<p className={styles.bio}>{specialist.bio}</p>

										<ul
											className={styles.chips}
											aria-label={t('specialtiesLabel')}
										>
											{specialist.specialties.map((specialty) => (
												<li key={specialty} className={styles.chip}>
													{specialty}
												</li>
											))}
										</ul>

										<div className={styles.footer}>
											<div className={styles.rating}>
												<Stars rating={specialist.rating} />
												{specialist.reviewsCount > 0 ? (
													<>
														<span className="visually-hidden">
															{t('rating')}:{' '}
														</span>
														<span className={styles.ratingValue}>
															{ratingFormat.format(specialist.rating)}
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

											<Button
												className={styles.book}
												variant="ghost-rose"
												size="sm"
												href={getAbsoluteMasterUrl(
													locale,
													specialist.bookingPath,
												)}
												external
												arrow
											>
												{t('bookLabel')}
												<span className="visually-hidden">
													{' '}
													— {specialist.name}. {tA11y('external')}
												</span>
											</Button>
										</div>
									</div>
								</article>
							</Reveal>
						</li>
					))}
				</ul>

				<Reveal delay={200}>
					<p className={styles.note}>{t('note')}</p>
				</Reveal>
			</div>
		</section>
	);
}
