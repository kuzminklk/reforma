import {getLocale, getTranslations} from 'next-intl/server';
import {ArrowDown} from '@/components/ui/Icons';
import {Reveal} from '@/components/ui/Reveal';
import {Marquee} from '@/components/ui/Marquee';
import {ParallaxMedia} from '@/components/ui/ParallaxMedia';
import {Stars} from '@/components/ui/Stars';
import {heroImages} from '@/content/images';
import {getBookingUrl, salon} from '@/content/salon';
import type {LocaleCode} from '@/content/types';
import {sectionIds} from '@/lib/site';
import styles from './Hero.module.css';

/**
 * Opening composition: Silke-inspired champagne stage with airy light-weight
 * display typography, a delicate hairline circular booking CTA, a seamless
 * studio beauty portrait with a soft mist wordmark, and a whisper-light ribbon.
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
							<a
								className="ring-cta"
								href={bookingHref}
								target="_blank"
								rel="noopener noreferrer"
							>
								<span>{t('cta')}</span>
							</a>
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
					<div className={styles.archWrap}>
						<ParallaxMedia
							src={heroImages.waves.src}
							alt={t('imageAlt')}
							width={heroImages.waves.width}
							height={heroImages.waves.height}
							sizes="(max-width: 47.99rem) 92vw, (max-width: 63.99rem) 34rem, 42vw"
							priority
							strength={22}
							className={styles.arch}
							imageClassName={styles.archImage}
						/>
					</div>

					<span className={styles.mistVeil} aria-hidden="true" />
					<span
						className={`mist-word mist-word--light ${styles.mist}`}
						aria-hidden="true"
					>
						reforma
					</span>

					<Reveal delay={240} className={styles.scriptWrap}>
						<span className={`script ${styles.script}`} aria-hidden="true">
							{t('script')}
						</span>
					</Reveal>
				</div>
			</div>

			<div className={styles.ribbon}>
				<Marquee
					items={ribbonItems}
					tone="light"
					duration={56}
					gap="2.8rem"
					itemClassName={styles.ribbonItem}
				/>
			</div>
		</section>
	);
}
