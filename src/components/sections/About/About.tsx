import Image from 'next/image';
import {getLocale, getTranslations} from 'next-intl/server';
import {Button} from '@/components/ui/Button';
import {ArrowUpRight, Plus} from '@/components/ui/Icons';
import {MaskReveal, Reveal} from '@/components/ui/Reveal';
import {SectionHeading} from '@/components/ui/SectionHeading';
import {StatCounter} from '@/components/ui/StatCounter';
import {aboutImages, brandLogo} from '@/content/images';
import {salon} from '@/content/salon';
import {sectionIds} from '@/lib/site';
import {formatStatValue} from '@/lib/format';
import styles from './About.module.css';

/** Editorial "about" spread: statement, collage, signature numbers. */
export default async function About() {
	const t = await getTranslations('about');
	const locale = await getLocale();
	const points = t.raw('points') as string[];

	const stats = [
		{
			value: salon.signature.anniversaryYears,
			label: t('stats.years'),
			decimals: 0,
		},
		{
			value: salon.signature.instagramFollowers,
			label: t('stats.followers'),
			decimals: 0,
		},
		{value: salon.stats.rating, label: t('stats.rating'), decimals: 1},
		{value: salon.stats.reviewsCount, label: t('stats.reviews'), decimals: 0},
	].map((stat) => ({
		...stat,
		formatted: formatStatValue(stat.value, locale, stat.decimals),
	}));

	return (
		<section
			id={sectionIds.about}
			className={`section ${styles.about}`}
			aria-labelledby="about-title"
		>
			<div className={`container ${styles.inner}`}>
				<div className={styles.copy}>
					<SectionHeading
						index="01"
						label={t('label')}
						id="about-title"
						title={t('title')}
					/>

					<Reveal delay={60}>
						<p className={`statement ${styles.statement}`}>{t('statement')}</p>
					</Reveal>

					<Reveal delay={100}>
						<p className={styles.body}>{t('body')}</p>
					</Reveal>

					<Reveal delay={140}>
						<ul className={styles.points}>
							{points.map((point) => (
								<li key={point} className={styles.point}>
									<span className={styles.pointIcon} aria-hidden="true">
										<Plus width={13} height={13} />
									</span>
									{point}
								</li>
							))}
						</ul>
					</Reveal>

					<Reveal delay={200}>
						<blockquote className={styles.quote}>
							<p className="statement">{t('quote')}</p>
						</blockquote>
					</Reveal>

					<Reveal delay={260}>
						<Button href={`#${sectionIds.team}`} variant="ghost-rose" arrow>
							{t('cta')}
						</Button>
					</Reveal>
				</div>

				<div className={styles.collage}>
					<MaskReveal delay={60} className={styles.teamWrap}>
						<figure className={styles.figure}>
							<Image
								src={aboutImages.team.src}
								alt={t('imageMainAlt')}
								width={aboutImages.team.width}
								height={aboutImages.team.height}
								sizes="(max-width: 47.99rem) 88vw, 30rem"
								className={styles.teamImage}
							/>
							<figcaption className={styles.caption}>{t('teamCaption')}</figcaption>
						</figure>
					</MaskReveal>

					<Reveal delay={160} className={styles.interiorWrap}>
						<figure className={styles.figureSmall}>
							<Image
								src={aboutImages.interior.src}
								alt={t('imageSmallAlt')}
								width={aboutImages.interior.width}
								height={aboutImages.interior.height}
								sizes="(max-width: 47.99rem) 40vw, 13rem"
								className={styles.interiorImage}
							/>
							<figcaption className={styles.caption}>
								{t('interiorCaption')}
							</figcaption>
						</figure>
					</Reveal>

					<Reveal delay={200} className={styles.processWrap}>
						<span className={styles.processCard}>
							<Image
								src={aboutImages.process.src}
								alt={t('processAlt')}
								width={aboutImages.process.width}
								height={aboutImages.process.height}
								sizes="(max-width: 47.99rem) 30vw, 10rem"
							/>
						</span>
					</Reveal>

					<Reveal delay={240} className={styles.logoWrap}>
						<span className={styles.logoCard}>
							<Image
								src={brandLogo.src}
								alt="Reforma"
								width={brandLogo.width}
								height={brandLogo.height}
								sizes="7rem"
							/>
						</span>
					</Reveal>
				</div>
			</div>

			<div className={`container ${styles.statsRow}`}>
				<dl className={styles.stats}>
					{stats.map((stat, index) => (
						<Reveal key={stat.label} delay={index * 80} className={styles.stat}>
							<dd className={styles.statValue}>
								<StatCounter
									value={stat.value}
									formatted={stat.formatted}
									decimals={stat.decimals}
									locale={locale}
								/>
							</dd>
							<dt className="stat-label">{stat.label}</dt>
						</Reveal>
					))}
				</dl>

				<Reveal delay={260} className={styles.instagramLink}>
					<a
						className="link-underline"
						href={salon.instagram}
						target="_blank"
						rel="noopener noreferrer"
					>
						{salon.instagramHandle}
						<ArrowUpRight width={14} height={14} />
					</a>
				</Reveal>
			</div>
		</section>
	);
}
