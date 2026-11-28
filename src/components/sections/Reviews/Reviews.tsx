import {getLocale, getTranslations} from 'next-intl/server';
import {getReviews} from '@/content';
import type {ReviewView} from '@/content';
import {getBookingUrl, salon} from '@/content/salon';
import type {LocaleCode} from '@/content/types';
import {formatReviewDate} from '@/lib/format';
import {sectionIds} from '@/lib/site';
import {ArrowUpRight} from '@/components/ui/Icons';
import {Reveal} from '@/components/ui/Reveal';
import {SectionHeading} from '@/components/ui/SectionHeading';
import {Stars} from '@/components/ui/Stars';
import styles from './Reviews.module.css';

type SourceLabels = Record<ReviewView['source'], string>;

interface AuthorProps {
	review: ReviewView;
	locale: LocaleCode;
	className?: string;
}

/** Avatar initial, name and localized month/year for one review. */
function Author({review, locale, className}: AuthorProps) {
	return (
		<div className={[styles.author, className].filter(Boolean).join(' ')}>
			<span className={styles.avatar} aria-hidden="true">
				{review.author.trim().charAt(0)}
			</span>
			<div className={styles.authorInfo}>
				<p className={styles.authorName}>{review.author}</p>
				<p className={styles.date}>{formatReviewDate(review.date, locale)}</p>
			</div>
		</div>
	);
}

interface SourceBadgeProps {
	source: ReviewView['source'];
	labels: SourceLabels;
}

function SourceBadge({source, labels}: SourceBadgeProps) {
	return (
		<span className={styles.badge} data-source={source}>
			{labels[source]}
		</span>
	);
}

/**
 * Reviews v2: a rating plaque, one long-form guest story set in oversized
 * serif italics and a refined grid for the rest, closing on a rose DIKIDI card.
 */
export default async function Reviews() {
	const locale = (await getLocale()) as LocaleCode;
	const t = await getTranslations('reviews');
	const tA11y = await getTranslations('a11y');
	const reviews = getReviews(locale);
	const bookingUrl = getBookingUrl(locale);
	const sourceLabels: SourceLabels = {
		dikidi: t('sourceDikidi'),
		google: t('sourceGoogle'),
	};

	// The longest published story is promoted to the editorial feature.
	const featured = reviews.reduce((longest, review) =>
		review.text.length > longest.text.length ? review : longest,
	);
	const rest = reviews.filter((review) => review.id !== featured.id);

	return (
		<section
			id={sectionIds.reviews}
			className={`section section--alt ${styles.section}`}
			aria-labelledby="reviews-title"
		>
			<div className="container">
				<div className={styles.head}>
					<Reveal className={styles.headMain}>
						<SectionHeading
							id="reviews-title"
							index="06"
							label={t('label')}
							title={t('title')}
							lead={t('lead')}
						/>
					</Reveal>

					<Reveal delay={90} className={styles.scoreWrap}>
						<aside className={`card-soft ${styles.scoreCard}`} aria-label={t('label')}>
							<div className={styles.scoreHead}>
								<p className={styles.score}>{t('rating')}</p>
								<div className={styles.scoreMeta}>
									<Stars
										rating={salon.stats.rating}
										className={styles.scoreStars}
									/>
									<p className={styles.scoreNote}>{t('basedOn')}</p>
								</div>
							</div>
							<div className={styles.scoreFoot}>
								<span className={styles.scoreSource}>{t('sourceDikidi')}</span>
								<a
									className={`link-underline ${styles.scoreLink}`}
									href={bookingUrl}
									target="_blank"
									rel="noopener noreferrer"
								>
									{t('more')}
									<ArrowUpRight width={14} height={14} />
									<span className="visually-hidden"> — {tA11y('external')}</span>
								</a>
							</div>
						</aside>
					</Reveal>
				</div>

				<ul className={styles.layout}>
					<li className={styles.featuredCell}>
						<Reveal className={styles.fill}>
							<figure className={`card-soft ${styles.featured}`}>
								<div className={styles.featuredTop}>
									<Stars rating={featured.rating} />
									<SourceBadge source={featured.source} labels={sourceLabels} />
								</div>

								<blockquote className={styles.featuredQuote}>
									<span className={styles.quoteMark} aria-hidden="true">
										“
									</span>
									<p>{featured.text}</p>
								</blockquote>

								<figcaption className={styles.featuredFoot}>
									<Author review={featured} locale={locale} />
									<span className={styles.service}>
										<span className="visually-hidden">
											{t('serviceLabel')}:{' '}
										</span>
										{featured.service}
									</span>
								</figcaption>
							</figure>
						</Reveal>
					</li>

					{rest.map((review, index) => (
						<li key={review.id} className={styles.cell}>
							<Reveal delay={40 + (index % 4) * 45} className={styles.fill}>
								<figure className={`${styles.card} ${styles.fill}`}>
									<div className={styles.cardTop}>
										<Stars rating={review.rating} />
										<SourceBadge source={review.source} labels={sourceLabels} />
									</div>

									<blockquote className={styles.quote}>
										<p>{review.text}</p>
									</blockquote>

									<figcaption className={styles.cardFoot}>
										<Author review={review} locale={locale} />
										<span className={styles.service}>
											<span className="visually-hidden">
												{t('serviceLabel')}:{' '}
											</span>
											{review.service}
										</span>
									</figcaption>
								</figure>
							</Reveal>
						</li>
					))}

					<li className={styles.ctaCell}>
						<Reveal delay={80} className={styles.fill}>
							<a
								className={styles.ctaCard}
								href={bookingUrl}
								target="_blank"
								rel="noopener noreferrer"
							>
								<span className={styles.ctaKicker}>{t('sourceDikidi')}</span>
								<span className={styles.ctaTitle}>{t('more')}</span>
								<span className={styles.ctaArrow} aria-hidden="true">
									<ArrowUpRight width={18} height={18} />
								</span>
								<span className="visually-hidden"> — {tA11y('external')}</span>
							</a>
						</Reveal>
					</li>
				</ul>
			</div>
		</section>
	);
}
