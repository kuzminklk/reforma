import {getTranslations} from 'next-intl/server';
import {MaskReveal, Reveal} from '@/components/ui/Reveal';
import {ParallaxMedia} from '@/components/ui/ParallaxMedia';
import {editorialImages} from '@/content/images';
import styles from './Interlude.module.css';

/**
 * Full-bleed editorial pause between services and the team: one photograph,
 * one quiet statement, and a tracked micro-label.
 */
export default async function Interlude() {
	const t = await getTranslations('interlude');

	return (
		<section className={styles.interlude} aria-label={t('statement')}>
			<MaskReveal className={styles.mediaWrap} delay={40}>
				<ParallaxMedia
					src={editorialImages.hairBw.src}
					alt={t('alt')}
					width={editorialImages.hairBw.width}
					height={editorialImages.hairBw.height}
					sizes="100vw"
					strength={60}
					className={styles.media}
				/>
			</MaskReveal>

			<div className={styles.tint} aria-hidden="true" />
			<div className="grain" aria-hidden="true" />

			<div className={`container ${styles.inner}`}>
				<Reveal delay={100}>
					<p className={styles.kicker}>{t('script')}</p>
				</Reveal>
				<Reveal delay={60}>
					<p className={`statement ${styles.statement}`}>{t('statement')}</p>
				</Reveal>
				<Reveal delay={180}>
					<p className={styles.caption}>{t('caption')}</p>
				</Reveal>
			</div>
		</section>
	);
}
