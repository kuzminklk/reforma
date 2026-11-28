import Image from 'next/image';
import type {SVGProps} from 'react';
import {getLocale, getTranslations} from 'next-intl/server';
import {getInstagramPosts} from '@/content';
import {toLocaleCode} from '@/content/locale';
import {salon} from '@/content/salon';
import type {LocaleCode} from '@/content/types';
import {formatReviewDate} from '@/lib/format';
import {Button} from '@/components/ui/Button';
import {ArrowUpRight, Instagram} from '@/components/ui/Icons';
import {Reveal} from '@/components/ui/Reveal';
import {SectionHeading} from '@/components/ui/SectionHeading';
import styles from './Instagram.module.css';

type IconProps = SVGProps<SVGSVGElement>;

const iconBase = {
	width: 14,
	height: 14,
	viewBox: '0 0 20 20',
	fill: 'none',
	stroke: 'currentColor',
	strokeWidth: 1.6,
	strokeLinecap: 'round',
	strokeLinejoin: 'round',
	'aria-hidden': true,
	focusable: false,
} as const;

/** Heart for the likes counter (social, not part of the shared icon set). */
function Heart(props: IconProps) {
	return (
		<svg {...iconBase} fill="currentColor" stroke="none" {...props}>
			<path d="M10 16.4S3.6 12.6 3.6 8a3.6 3.6 0 0 1 6.4-2.3A3.6 3.6 0 0 1 16.4 8c0 4.6-6.4 8.4-6.4 8.4Z" />
		</svg>
	);
}

/** Clips / reels badge glyph. */
function Play(props: IconProps) {
	return (
		<svg {...iconBase} {...props}>
			<circle cx="10" cy="10" r="7.5" />
			<path d="M8.4 6.9 13 10l-4.6 3.1V6.9Z" fill="currentColor" stroke="none" />
		</svg>
	);
}

/** Carousel badge glyph — two stacked slides. */
function Carousel(props: IconProps) {
	return (
		<svg {...iconBase} {...props}>
			<rect x="6.6" y="4.4" width="8.9" height="8.9" rx="1.6" />
			<path d="M4.5 7.2v6.7a1.6 1.6 0 0 0 1.6 1.6h6.7" />
		</svg>
	);
}

function KindIcon({kind}: {kind: 'feed' | 'clips' | 'carousel'}) {
	if (kind === 'clips') return <Play />;
	if (kind === 'carousel') return <Carousel />;
	return <Instagram width={14} height={14} />;
}

/** Card widths call for crops between portrait and square. */
const RATIOS = [
	'4 / 5',
	'3 / 4',
	'1 / 1',
	'4 / 5',
	'2 / 3',
	'3 / 4',
	'1 / 1',
	'4 / 5',
	'3 / 4',
	'4 / 5',
];

const CARD_SIZES = '(max-width: 599px) 76vw, (max-width: 1100px) 42vw, 22rem';

/**
 * «Жизнь салона» — the real @reforma_salon feed as a horizontal, snap-scrolling
 * editorial rail. Fully static: no client JavaScript, every post links out in a
 * new tab and the rail scrolls natively on touch, trackpad and keyboard.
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
			<div className={styles.aura} aria-hidden="true" />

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
							<span className={styles.proofIcon} aria-hidden="true">
								<Instagram width={18} height={18} />
							</span>
							<a
								className={`script ${styles.handle}`}
								href={salon.instagram}
								target="_blank"
								rel="noopener noreferrer"
							>
								{salon.instagramHandle}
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
						{posts.map((post, index) => (
							<li key={post.id} className={styles.cell}>
								<article className={styles.card} data-kind={post.kind}>
									<a
										className={`${styles.media} image-zoom`}
										href={post.permalink}
										target="_blank"
										rel="noopener noreferrer"
										aria-label={`${t('postLabel')}: ${post.caption}`}
									>
										<span
											className={styles.imageFrame}
											style={{aspectRatio: RATIOS[index % RATIOS.length]}}
										>
											<Image
												src={post.src}
												alt={post.caption}
												fill
												sizes={CARD_SIZES}
												className={styles.image}
											/>
										</span>
										<span className={styles.badge}>
											<KindIcon kind={post.kind} />
											{t('postLabel')}
										</span>
										<span className={styles.go} aria-hidden="true">
											<ArrowUpRight width={15} height={15} />
										</span>
										<time className={styles.date} dateTime={post.date}>
											{formatReviewDate(post.date, locale)}
										</time>
									</a>

									<div className={styles.body}>
										<p className={styles.caption}>{post.caption}</p>

										<div className={styles.meta}>
											<span className={styles.likes}>
												<Heart />
												<span className={styles.likesCount}>
													{numberFormat.format(post.likes)}
												</span>
												<span className={styles.likesLabel}>
													{t('likes')}
												</span>
											</span>
											<a
												className={`link-underline ${styles.permalink}`}
												href={post.permalink}
												target="_blank"
												rel="noopener noreferrer"
											>
												{salon.instagramHandle}
												<ArrowUpRight width={14} height={14} />
												<span className="visually-hidden">
													{' '}
													— {tA11y('external')}
												</span>
											</a>
										</div>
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
						<p className={styles.sourceNote}>
							<span className={styles.sourceMark} aria-hidden="true" />
							{t('sourceNote')}
						</p>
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
