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

/** Reviews: rating summary and the eight real DIKIDI/Google guest reviews. */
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

	return (
		<section
			id={sectionIds.reviews}
			className="section section--alt"
			aria-labelledby="reviews-title"
		>
			<div className="container">
				<div className={styles.head}>
					<Reveal delay={60} className={styles.headMain}>
						<SectionHeading
							id="reviews-title"
							label={t('label')}
							title={t('title')}
							lead={t('lead')}
						/>
					</Reveal>

					<Reveal delay={120} className={styles.scoreWrap}>
						<div className={styles.scoreCard} data-theme="dark">
							<p className={styles.score}>{t('rating')}</p>
							<Stars rating={salon.stats.rating} className={styles.scoreStars} />
							<p className={styles.scoreNote}>{t('basedOn')}</p>
							<span className={styles.scoreSource}>{t('sourceDikidi')}</span>
							<a
								className={`link-arrow ${styles.more}`}
								href={bookingUrl}
								target="_blank"
								rel="noopener noreferrer"
							>
								{t('more')}
								<ArrowUpRight width={15} height={15} />
								<span className="visually-hidden">{tA11y('external')}</span>
							</a>
						</div>
					</Reveal>
				</div>

				<ul className={styles.cards}>
					{reviews.map((review, index) => (
						<li key={review.id} className={styles.cell}>
							<Reveal delay={60 + (index % 3) * 60} className={styles.reveal}>
								<article className={styles.card}>
									<div className={styles.cardTop}>
										<Stars rating={review.rating} />
										<span className={styles.badge} data-source={review.source}>
											{sourceLabels[review.source]}
										</span>
									</div>

									<blockquote className={styles.quote}>
										<p>{review.text}</p>
									</blockquote>

									<div className={styles.cardBottom}>
										<div className={styles.author}>
											<span className={styles.avatar} aria-hidden="true">
												{review.author.trim().charAt(0)}
											</span>
											<div className={styles.authorInfo}>
												<p className={styles.authorName}>{review.author}</p>
												<p className={styles.date}>
													{formatReviewDate(review.date, locale)}
												</p>
											</div>
										</div>
										<span className={styles.service}>
											<span className="visually-hidden">
												{t('serviceLabel')}:{' '}
											</span>
											{review.service}
										</span>
									</div>
								</article>
							</Reveal>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}
