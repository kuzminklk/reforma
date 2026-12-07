import Image from 'next/image';
import {getTranslations} from 'next-intl/server';
import {Button} from '@/components/ui/Button';
import {ArrowUpRight} from '@/components/ui/Icons';
import {MaskReveal, Reveal} from '@/components/ui/Reveal';
import {SectionHeading} from '@/components/ui/SectionHeading';
import {aboutImages} from '@/content/images';
import {salon} from '@/content/salon';
import {sectionIds} from '@/lib/site';
import styles from './About.module.css';

/** Editorial "about" spread: calm statement, typographic pillars, clean diptych. */
export default async function About() {
	const t = await getTranslations('about');
	const tA11y = await getTranslations('a11y');
	const points = t.raw('points') as string[];

	return (
		<section
			id={sectionIds.about}
			className={`section section--white ${styles.about}`}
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
									<span className={styles.pointDash} aria-hidden="true">
										—
									</span>
									<span>{point}</span>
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
						<div className={styles.actions}>
							<Button href={`#${sectionIds.team}`} variant="outline" arrow>
								{t('cta')}
							</Button>
							<a
								className="link-underline"
								href={salon.instagram}
								target="_blank"
								rel="noopener noreferrer"
							>
								{salon.instagramHandle}
								<ArrowUpRight width={14} height={14} aria-hidden="true" />
								<span className="visually-hidden"> — {tA11y('external')}</span>
							</a>
						</div>
					</Reveal>
				</div>

				<div className={styles.diptych}>
					<MaskReveal delay={60} className={styles.teamCol}>
						<figure className={styles.figure}>
							<div className={styles.teamFrame}>
								<Image
									src={aboutImages.team.src}
									alt={t('imageMainAlt')}
									width={aboutImages.team.width}
									height={aboutImages.team.height}
									sizes="(max-width: 47.99rem) 88vw, 28vw"
									className={styles.teamImage}
								/>
							</div>
							<figcaption className={styles.caption}>{t('teamCaption')}</figcaption>
						</figure>
					</MaskReveal>

					<Reveal delay={160} className={styles.interiorCol}>
						<figure className={styles.figure}>
							<div className={styles.interiorFrame}>
								<Image
									src={aboutImages.interior.src}
									alt={t('imageSmallAlt')}
									width={aboutImages.interior.width}
									height={aboutImages.interior.height}
									sizes="(max-width: 47.99rem) 64vw, 20vw"
									className={styles.interiorImage}
								/>
							</div>
							<figcaption className={styles.caption}>
								{t('interiorCaption')}
							</figcaption>
						</figure>
					</Reveal>
				</div>
			</div>
		</section>
	);
}
