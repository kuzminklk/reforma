import Image from 'next/image';
import {getLocale, getTranslations} from 'next-intl/server';
import {Button} from '@/components/ui/Button';
import {ArrowDown, ArrowUpRight} from '@/components/ui/Icons';
import {MaskReveal, Reveal} from '@/components/ui/Reveal';
import {Marquee} from '@/components/ui/Marquee';
import {ParallaxMedia} from '@/components/ui/ParallaxMedia';
import {Stars} from '@/components/ui/Stars';
import {heroImages} from '@/content/images';
import {getBookingUrl, salon} from '@/content/salon';
import type {LocaleCode} from '@/content/types';
import {sectionIds} from '@/lib/site';
import styles from './Hero.module.css';

/**
 * Opening composition v2: oversized headline on a warm sand stage, a real
 * salon portrait in an arch frame with a handwritten signature, an editorial
 * detail card, the anniversary stamp, the circular booking badge and the
 * service ribbon along the bottom.
 */
export default async function Hero() {
	const locale = (await getLocale()) as LocaleCode;
	const t = await getTranslations('hero');
	const tc = await getTranslations('common');
	const ribbon = await getTranslations('ribbon');
	const bookingHref = getBookingUrl(locale);
	const ribbonItems = ribbon.raw('items') as string[];

	return (
		<section id={sectionIds.hero} className={styles.hero} aria-labelledby="hero-title">
			<div className="grain" aria-hidden="true" />
			<span className={styles.ghost} aria-hidden="true">
				reforma
			</span>

			<div className={`container ${styles.inner}`}>
				<div className={styles.copy}>
					<Reveal>
						<p className={styles.label}>{t('label')}</p>
					</Reveal>

					<Reveal delay={70}>
						<h1
							id="hero-title"
							className={styles.title}
							aria-label={`${t('titleLine1')} ${t('titleAccent')} ${t('titleLine2')}`}
						>
							<span className={styles.titleLine}>{t('titleLine1')}</span>{' '}
							<span className={styles.titleLine}>
								<em className={styles.titleAccent}>{t('titleAccent')}</em>{' '}
								{t('titleLine2')}
							</span>
						</h1>
					</Reveal>

					<Reveal delay={150}>
						<p className={styles.lead}>{t('lead')}</p>
					</Reveal>

					<Reveal delay={220}>
						<div className={styles.actions}>
							<Button href={bookingHref} external size="lg" arrow>
								{t('cta')}
							</Button>
							<a className="link-underline" href={`#${sectionIds.services}`}>
								{t('secondary')}
								<ArrowDown width={15} height={15} />
							</a>
						</div>
					</Reveal>

					<Reveal delay={300}>
						<div className={styles.proof}>
							<Stars rating={salon.stats.rating} />
							<strong className={styles.proofRating}>{tc('rating')}</strong>
							<span className={styles.proofDot} aria-hidden="true" />
							<span>{t('ratingNote')}</span>
							<span className={styles.proofDot} aria-hidden="true" />
							<span>{t('mastersNote')}</span>
						</div>
					</Reveal>
				</div>

				<div className={styles.media}>
					<Reveal delay={140} className={styles.stampWrap}>
						<span className={`stamp ${styles.stamp}`}>
							<b>{t('stampYears')}</b>
							{t('stampText')}
						</span>
					</Reveal>

					<MaskReveal delay={120} className={styles.archWrap}>
						<ParallaxMedia
							src={heroImages.waves.src}
							alt={t('imageAlt')}
							width={heroImages.waves.width}
							height={heroImages.waves.height}
							sizes="(max-width: 47.99rem) 92vw, (max-width: 63.99rem) 34rem, 42vw"
							priority
							strength={34}
							className={styles.arch}
							imageClassName={styles.archImage}
						/>
					</MaskReveal>

					<Reveal delay={260} className={styles.scriptWrap}>
						<span className={`script ${styles.script}`} aria-hidden="true">
							{t('script')}
						</span>
					</Reveal>

					<Reveal delay={340} className={styles.detailWrap}>
						<span className={styles.detail}>
							<Image
								src={heroImages.mood.src}
								alt={t('smallAlt')}
								width={heroImages.mood.width}
								height={heroImages.mood.height}
								sizes="(max-width: 47.99rem) 38vw, 14rem"
								className={styles.detailImage}
							/>
						</span>
					</Reveal>

					<Reveal delay={420} className={styles.ringWrap}>
						<a
							className={styles.ring}
							href={bookingHref}
							target="_blank"
							rel="noopener noreferrer"
							aria-label={`${tc('bookOnline')} — ${tc('instagram')}`}
						>
							<span>{tc('book')}</span>
							<ArrowUpRight width={18} height={18} />
						</a>
					</Reveal>
				</div>

				<Reveal delay={480} className={styles.bottom}>
					<a className={styles.scroll} href={`#${sectionIds.about}`}>
						<span className={styles.scrollIcon} aria-hidden="true">
							<ArrowDown width={15} height={15} />
						</span>
						<span>{t('scroll')}</span>
					</a>
				</Reveal>
			</div>

			<div className={styles.ribbon}>
				<Marquee
					items={ribbonItems}
					tone="ink"
					duration={52}
					gap="2.4rem"
					itemClassName={styles.ribbonItem}
				/>
			</div>
		</section>
	);
}
