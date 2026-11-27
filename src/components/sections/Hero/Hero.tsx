import Image from 'next/image';
import {getLocale, getTranslations} from 'next-intl/server';
import {Button} from '@/components/ui/Button';
import {ArrowDown, ArrowRight, ArrowUpRight} from '@/components/ui/Icons';
import {Reveal} from '@/components/ui/Reveal';
import {Stars} from '@/components/ui/Stars';
import {heroImage} from '@/content/images';
import {getBookingUrl, salon} from '@/content/salon';
import type {LocaleCode} from '@/content/types';
import {sectionIds} from '@/lib/site';
import styles from './Hero.module.css';

function cx(...classes: Array<string | false | undefined>) {
	return classes.filter(Boolean).join(' ');
}

/**
 * Editorial opening composition: oversized headline, warm-gradient sand
 * backdrop with a ghost word, the salon portrait with a handwritten accent and
 * the circular appointment CTA, and the rating proof along the bottom.
 */
export default async function Hero() {
	const locale = (await getLocale()) as LocaleCode;
	const t = await getTranslations('hero');
	const tc = await getTranslations('common');
	const ta = await getTranslations('a11y');
	const bookingHref = getBookingUrl(locale);

	return (
		<section id={sectionIds.hero} className={styles.hero} aria-labelledby="hero-title">
			<span className={cx('ghost-word', styles.ghost)} aria-hidden="true">
				{t('script')}
			</span>

			<div className={cx('container', styles.inner)}>
				<div className={styles.copy}>
					<Reveal>
						<p className={cx('label', styles.eyebrow)}>{t('label')}</p>
					</Reveal>
					<Reveal delay={80}>
						<h1 className={styles.title} id="hero-title">
							<span className={styles.titleLine}>{t('titleLine1')}</span>
							<span className={styles.titleLine}>{t('titleLine2')}</span>
						</h1>
					</Reveal>
					<Reveal delay={150}>
						<p className={styles.lead}>{t('lead')}</p>
					</Reveal>
					<Reveal delay={220}>
						<div className={styles.actions}>
							<Button href={bookingHref} external arrow>
								{t('cta')}
							</Button>
							<a
								className={cx('link-arrow', styles.secondary)}
								href={`#${sectionIds.services}`}
							>
								{t('secondary')}
								<ArrowRight width={16} height={16} />
							</a>
						</div>
					</Reveal>
				</div>

				<Reveal className={styles.media} delay={160}>
					<span className={cx('script', styles.script)} aria-hidden="true">
						{t('script')}
					</span>

					<div className={styles.frame}>
						<Image
							src={heroImage.src}
							alt={t('imageAlt')}
							fill
							priority
							sizes="(max-width: 47.99rem) 92vw, (max-width: 63.99rem) 34rem, (max-width: 84rem) 40vw, 30rem"
							className={styles.image}
						/>
					</div>

					<a
						className={cx('ring-cta', styles.ring)}
						href={bookingHref}
						target="_blank"
						rel="noopener noreferrer"
					>
						<span className={styles.ringLabel}>{tc('book')}</span>
						<ArrowUpRight width={17} height={17} />
						<span className="visually-hidden">
							{tc('bookOnline')} — {ta('external')}
						</span>
					</a>
				</Reveal>

				<Reveal className={styles.bottom} delay={300}>
					<div className={styles.proof}>
						<span className={styles.proofStars} aria-hidden="true">
							<Stars rating={salon.stats.rating} />
						</span>
						<p className={styles.proofText}>
							<strong>{tc('rating')}</strong>
							<span className={styles.proofDot} aria-hidden="true" />
							<span>{t('ratingNote')}</span>
						</p>
					</div>

					<a className={styles.scroll} href={`#${sectionIds.about}`}>
						<span className={styles.scrollIcon} aria-hidden="true">
							<ArrowDown width={15} height={15} />
						</span>
						<span>{t('scroll')}</span>
					</a>
				</Reveal>
			</div>
		</section>
	);
}
