import Image from 'next/image';
import {getLocale, getTranslations} from 'next-intl/server';
import {ArrowRight, Plus} from '@/components/ui/Icons';
import {Reveal} from '@/components/ui/Reveal';
import {SectionHeading} from '@/components/ui/SectionHeading';
import {Stars} from '@/components/ui/Stars';
import {getServiceCategories, getSpecialists} from '@/content';
import {aboutImages} from '@/content/images';
import {salon} from '@/content/salon';
import type {LocaleCode} from '@/content/types';
import {sectionIds} from '@/lib/site';
import styles from './About.module.css';

/**
 * Two-column editorial introduction: the salon story, quote and key points on
 * the left; a layered photo collage with a floating rating/stats card on the
 * right. Service and specialist counts are derived from the content modules so
 * the numbers can never drift from the catalogue.
 */
export default async function About() {
	const locale = (await getLocale()) as LocaleCode;
	const t = await getTranslations('about');
	const tc = await getTranslations('common');
	const th = await getTranslations('hero');

	const servicesCount = getServiceCategories(locale).reduce(
		(total, category) => total + category.services.length,
		0,
	);
	const specialistsCount = getSpecialists(locale).length;
	const points = t.raw('points') as string[];

	return (
		<section
			id={sectionIds.about}
			className={`section section--alt ${styles.about}`}
			aria-labelledby="about-title"
		>
			<div className={`container ${styles.grid}`}>
				<div className={styles.content}>
					<Reveal>
						<SectionHeading
							id="about-title"
							label={t('label')}
							title={t('title')}
							lead={t('lead')}
						/>
					</Reveal>

					<Reveal delay={90}>
						<p className={styles.body}>{t('body')}</p>
					</Reveal>

					<Reveal delay={150}>
						<blockquote className={styles.quote}>
							<p className="serif">{t('quote')}</p>
						</blockquote>
					</Reveal>

					<Reveal delay={210}>
						<ul className={styles.points}>
							{points.map((point) => (
								<li key={point} className={styles.point}>
									<span className={styles.pointIcon} aria-hidden="true">
										<Plus width={13} height={13} />
									</span>
									<span>{point}</span>
								</li>
							))}
						</ul>
					</Reveal>

					<Reveal delay={270}>
						<a className={`link-arrow ${styles.more}`} href={`#${sectionIds.services}`}>
							{th('secondary')}
							<ArrowRight width={16} height={16} />
						</a>
					</Reveal>
				</div>

				<Reveal className={styles.media} delay={140}>
					<div className={styles.primary}>
						<Image
							src={aboutImages.primary.src}
							alt={t('imagePrimaryAlt')}
							fill
							sizes="(max-width: 47.99rem) 100vw, (max-width: 63.99rem) 62vw, 27rem"
							className={styles.image}
						/>
					</div>

					<div className={styles.secondary}>
						<Image
							src={aboutImages.secondary.src}
							alt={t('imageSecondaryAlt')}
							fill
							sizes="(max-width: 47.99rem) 58vw, (max-width: 63.99rem) 34vw, 16rem"
							className={styles.image}
						/>
					</div>

					<div className={styles.stats}>
						<p className={styles.statsLabel}>{t('stats.rating')}</p>
						<div className={styles.statsRating}>
							<p className={styles.statsValue}>{tc('rating')}</p>
							<Stars rating={salon.stats.rating} className={styles.statsStars} />
						</div>
						<p className={styles.statsCount}>
							{salon.stats.ratingsCount} {t('stats.ratings')}
						</p>
						<hr className={`rule ${styles.statsRule}`} />
						<dl className={styles.statsGrid}>
							<div className={styles.stat}>
								<dt className={styles.statLabel}>{t('stats.services')}</dt>
								<dd className={styles.statValue}>{servicesCount}</dd>
							</div>
							<div className={styles.stat}>
								<dt className={styles.statLabel}>{t('stats.specialists')}</dt>
								<dd className={styles.statValue}>{specialistsCount}</dd>
							</div>
						</dl>
					</div>
				</Reveal>
			</div>
		</section>
	);
}
