import {getLocale, getTranslations} from 'next-intl/server';
import {getReviews} from '@/content';
import {getBookingUrl, salon} from '@/content/salon';
import type {LocaleCode} from '@/content/types';
import {formatReviewDate} from '@/lib/format';
import {sectionIds} from '@/lib/site';
import {ArrowUpRight} from '@/components/ui/Icons';
import {Reveal} from '@/components/ui/Reveal';
import {SectionHeading} from '@/components/ui/SectionHeading';
import {Stars} from '@/components/ui/Stars';
import styles from './Reviews.module.css';

/**
 * Reviews — Silke-inspired warm champagne testimonials band: soft mist
 * watermark, centered heading & rating lockup, featured serif story, and
 * hairline-bordered transparent cards.
 */
export default async function Reviews() {
	const locale = (await getLocale()) as LocaleCode;
	const t = await getTranslations('reviews');
	const tA11y = await getTranslations('a11y');
	const reviews = getReviews(locale);
	const bookingUrl = getBookingUrl(locale);
	const sourceLabels = {
		dikidi: t('sourceDikidi'),
		google: t('sourceGoogle'),
	};

	const featured = reviews.reduce((longest, review) =>
		review.text.length > longest.text.length ? review : longest,
	);
	const rest = reviews.filter((review) => review.id !== featured.id);

	return (
		<section
			id={sectionIds.reviews}
			className={`section section--champagne ${styles.section}`}
			aria-labelledby="reviews-title"
		>
			<div className="container">
				<div className={styles.head}>
					<span className={`mist-word ${styles.mist}`} aria-hidden="true">
						testimonials
					</span>
					<Reveal className={styles.headMain}>
						<SectionHeading
							id="reviews-title"
							index="06"
							label={t('label')}
							title={t('title')}
							lead={t('lead')}
							align="center"
						/>
					</Reveal>

					<Reveal delay={90}>
						<aside className={styles.scoreLockup} aria-label={t('label')}>
							<p className={styles.score}>{t('rating')}</p>
							<Stars rating={salon.stats.rating} className={styles.scoreStars} />
							<span className={styles.scoreDot} aria-hidden="true" />
							<p className={styles.scoreNote}>{t('basedOn')}</p>
							<span className={styles.scoreDot} aria-hidden="true" />
							<a
								className={`link-underline ${styles.scoreLink}`}
								href={bookingUrl}
								target="_blank"
								rel="noopener noreferrer"
							>
								{t('more')}
								<ArrowUpRight width={14} height={14} aria-hidden="true" />
								<span className="visually-hidden"> — {tA11y('external')}</span>
							</a>
						</aside>
					</Reveal>
				</div>

				<Reveal className={styles.featuredWrap}>
					<figure className={styles.featured}>
						<div className={styles.featuredTop}>
							<Stars rating={featured.rating} />
							<span className={styles.source}>{sourceLabels[featured.source]}</span>
						</div>

						<blockquote className={styles.featuredQuote}>
							<p>{featured.text}</p>
						</blockquote>

						<figcaption className={styles.attribution}>
							<strong className={styles.authorName}>{featured.author}</strong>
							<span aria-hidden="true">·</span>
							<span>
								<span className="visually-hidden">{t('serviceLabel')}: </span>
								{featured.service}
							</span>
							<span aria-hidden="true">·</span>
							<span>{formatReviewDate(featured.date, locale)}</span>
						</figcaption>
					</figure>
				</Reveal>

				<ul className={styles.grid}>
					{rest.map((review, index) => (
						<li key={review.id} className={styles.cell}>
							<Reveal delay={40 + (index % 3) * 45} className={styles.fill}>
								<figure className={styles.item}>
									<div className={styles.itemTop}>
										<span className={styles.quoteMark} aria-hidden="true">
											“
										</span>
										<Stars rating={review.rating} />
										<span className={styles.source}>
											{sourceLabels[review.source]}
										</span>
									</div>

									<blockquote className={styles.quote}>
										<p>{review.text}</p>
									</blockquote>

									<figcaption className={styles.attribution}>
										<strong className={styles.authorName}>
											{review.author}
										</strong>
										<span aria-hidden="true">·</span>
										<span>
											<span className="visually-hidden">
												{t('serviceLabel')}:{' '}
											</span>
											{review.service}
										</span>
										<span aria-hidden="true">·</span>
										<span>{formatReviewDate(review.date, locale)}</span>
									</figcaption>
								</figure>
							</Reveal>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}
