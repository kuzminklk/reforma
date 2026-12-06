import Image from 'next/image';
import type {SVGProps} from 'react';
import {getLocale, getTranslations} from 'next-intl/server';
import {getInstagramPosts} from '@/content';
import {toLocaleCode} from '@/content/locale';
import {salon} from '@/content/salon';
import type {LocaleCode} from '@/content/types';
import {formatReviewDate} from '@/lib/format';
import {Button} from '@/components/ui/Button';
import {ArrowUpRight} from '@/components/ui/Icons';
import {Reveal} from '@/components/ui/Reveal';
import {SectionHeading} from '@/components/ui/SectionHeading';
import styles from './Instagram.module.css';

type IconProps = SVGProps<SVGSVGElement>;

/** Heart for the likes counter (social, not part of the shared icon set). */
function Heart(props: IconProps) {
	return (
		<svg
			width={13}
			height={13}
			viewBox="0 0 20 20"
			fill="currentColor"
			stroke="none"
			aria-hidden="true"
			focusable={false}
			{...props}
		>
			<path d="M10 16.4S3.6 12.6 3.6 8a3.6 3.6 0 0 1 6.4-2.3A3.6 3.6 0 0 1 16.4 8c0 4.6-6.4 8.4-6.4 8.4Z" />
		</svg>
	);
}

const CARD_SIZES = '(max-width: 599px) 76vw, (max-width: 1100px) 42vw, 22rem';

/**
 * «Жизнь салона» — the real @reforma_salon feed as a clean horizontal,
 * snap-scrolling editorial rail with unobstructed photography.
 */
export default async function InstagramFeed() {
	const locale = (await getLocale()) as LocaleCode;
	const t = await getTranslations('instagram');
	const tc = await getTranslations('common');
	const tA11y = await getTranslations('a11y');
	const posts = getInstagramPosts(locale);
	const numberFormat = new Intl.NumberFormat(toLocaleCode(locale));
	const followers = numberFormat.format(salon.signature.instagramFollowers);
	const publications = numberFormat.format(salon.signature.instagramPosts);

	return (
		<section
			id="instagram"
			className={`section ${styles.section}`}
			aria-labelledby="instagram-title"
		>
			<div className="container">
				<div className={styles.head}>
					<Reveal className={styles.headMain}>
						<SectionHeading
							id="instagram-title"
							index="05"
							label={t('label')}
							title={t('title')}
							lead={t('lead')}
						/>
					</Reveal>

					<Reveal delay={110} className={styles.proofWrap}>
						<div className={styles.proof}>
							<a
								className={`script ${styles.handle}`}
								href={salon.instagram}
								target="_blank"
								rel="noopener noreferrer"
							>
								{salon.instagramHandle}
								<ArrowUpRight width={16} height={16} aria-hidden="true" />
								<span className="visually-hidden"> — {tA11y('external')}</span>
							</a>
							<ul className={styles.stats}>
								<li className={styles.stat}>
									<span className={styles.statNumber}>{followers}</span>
									<span className="stat-label">{tc('followers')}</span>
								</li>
								<li className={styles.stat}>
									<span className={styles.statNumber}>{publications}</span>
									<span className="stat-label">{tc('publications')}</span>
								</li>
							</ul>
						</div>
					</Reveal>
				</div>
			</div>

			<Reveal delay={80} className={styles.railReveal}>
				<div className={styles.railViewport}>
					<ul className={styles.rail}>
						{posts.map((post) => (
							<li key={post.id} className={styles.cell}>
								<article className={styles.card} data-kind={post.kind}>
									<a
										className={`${styles.media} image-zoom`}
										href={post.permalink}
										target="_blank"
										rel="noopener noreferrer"
										aria-label={`${t('postLabel')}: ${post.caption}`}
									>
										<span className={styles.imageFrame}>
											<Image
												src={post.src}
												alt={post.caption}
												fill
												sizes={CARD_SIZES}
												className={styles.image}
											/>
										</span>
										<span className={styles.go} aria-hidden="true">
											<ArrowUpRight width={15} height={15} />
										</span>
									</a>

									<div className={styles.body}>
										<div className={styles.meta}>
											<time className={styles.date} dateTime={post.date}>
												{formatReviewDate(post.date, locale)}
											</time>
											<span className={styles.likes}>
												<Heart />
												<span className={styles.likesCount}>
													{numberFormat.format(post.likes)}
												</span>
												<span className="visually-hidden">
													{' '}
													{t('likes')}
												</span>
											</span>
										</div>
										<p className={styles.caption}>{post.caption}</p>
									</div>
								</article>
							</li>
						))}
					</ul>
				</div>
			</Reveal>

			<div className="container">
				<div className={styles.foot}>
					<Reveal delay={40} className={styles.footNote}>
						<p className={styles.sourceNote}>{t('sourceNote')}</p>
					</Reveal>
					<Reveal delay={90} className={styles.ctaWrap}>
						<Button href={salon.instagram} external variant="rose" arrow>
							{t('cta')}
						</Button>
					</Reveal>
				</div>
			</div>
		</section>
	);
}
