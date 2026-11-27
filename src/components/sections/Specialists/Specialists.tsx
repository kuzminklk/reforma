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

const tintClasses = [styles.tint0, styles.tint1, styles.tint2];
const DIKIDI_BASE = 'https://dikidi.app';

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

/** Absolute DIKIDI deep link — the content seed stores a root-relative path. */
function getAbsoluteMasterUrl(locale: LocaleCode, bookingPath: string): string {
	return `${DIKIDI_BASE}${getMasterBookingUrl(locale, bookingPath)}`;
}

/** Team: six typographic cards with rating and per-master booking links. */
export default async function Specialists() {
	const locale = (await getLocale()) as LocaleCode;
	const t = await getTranslations('specialists');
	const tA11y = await getTranslations('a11y');
	const specialists = getSpecialists(locale);
	const ratingFormat = new Intl.NumberFormat(locale === 'be' ? 'be' : locale, {
		minimumFractionDigits: 1,
		maximumFractionDigits: 1,
	});

	return (
		<section id={sectionIds.team} className="section section--alt" aria-labelledby="team-title">
			<div className="container">
				<Reveal delay={60}>
					<SectionHeading
						id="team-title"
						label={t('label')}
						title={t('title')}
						lead={t('lead')}
					/>
				</Reveal>

				<ul className={styles.cards}>
					{specialists.map((specialist, index) => (
						<li key={specialist.id} className={styles.cell}>
							<Reveal delay={60 + index * 60} className={styles.reveal}>
								<article
									className={`${styles.card} ${tintClasses[index % tintClasses.length]}`}
								>
									<header className={styles.cardHead}>
										<p className={styles.role}>{specialist.role}</p>
										<span className={styles.monogram} aria-hidden="true">
											{getMonogram(specialist.name)}
										</span>
									</header>

									<h3 className={styles.name}>{specialist.name}</h3>
									<p className={styles.bio}>{specialist.bio}</p>

									<ul
										className={styles.specialties}
										aria-label={t('specialtiesLabel')}
									>
										{specialist.specialties.map((specialty) => (
											<li key={specialty} className={styles.specialty}>
												{specialty}
											</li>
										))}
									</ul>

									<div className={styles.cardFooter}>
										<div className={styles.rating}>
											<Stars rating={specialist.rating} />
											{specialist.reviewsCount > 0 ? (
												<p className={styles.ratingText}>
													<span className="visually-hidden">
														{t('rating')}:{' '}
													</span>
													<span className={styles.ratingValue}>
														{ratingFormat.format(specialist.rating)}
													</span>
													<span
														className={styles.ratingDivider}
														aria-hidden="true"
													>
														·
													</span>
													<span>
														{t('reviewsCount', {
															count: specialist.reviewsCount,
														})}
													</span>
												</p>
											) : (
												<p className={styles.ratingText}>
													{t('noReviews')}
												</p>
											)}
										</div>

										<Button
											className={styles.book}
											variant="outline"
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
												{tA11y('external')}
											</span>
										</Button>
									</div>
								</article>
							</Reveal>
						</li>
					))}
				</ul>

				<Reveal delay={120}>
					<p className={styles.note}>{t('note')}</p>
				</Reveal>
			</div>
		</section>
	);
}
