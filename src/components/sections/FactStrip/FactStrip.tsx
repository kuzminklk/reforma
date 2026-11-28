import {getLocale, getTranslations} from 'next-intl/server';
import {Reveal} from '@/components/ui/Reveal';
import {StatCounter} from '@/components/ui/StatCounter';
import {salon} from '@/content/salon';
import {formatStatValue} from '@/lib/format';
import styles from './FactStrip.module.css';

/** Thin editorial band with the salon's signature numbers. */
export default async function FactStrip() {
	const t = await getTranslations('facts');
	const locale = await getLocale();

	const facts = [
		{value: salon.signature.anniversaryYears, label: t('years'), suffix: ''},
		{value: salon.signature.instagramFollowers, label: t('followers'), suffix: '+'},
		{value: salon.stats.ratingsCount, label: t('ratings'), suffix: ''},
		{value: salon.signature.servicesCount, label: t('services'), suffix: ''},
	].map((fact) => ({
		...fact,
		formatted: `${formatStatValue(fact.value, locale)}${fact.suffix}`,
	}));

	return (
		<section className={styles.strip} aria-label={t('label')}>
			<div className={`container ${styles.inner}`}>
				<Reveal className={styles.label}>
					<span className={styles.dot} aria-hidden="true" />
					<span>{t('label')}</span>
				</Reveal>

				<dl className={styles.grid}>
					{facts.map((fact, index) => (
						<Reveal key={fact.label} delay={index * 70} className={styles.item}>
							<dt className="stat-label">{fact.label}</dt>
							<dd className={styles.value}>
								<StatCounter
									value={fact.value}
									formatted={fact.formatted}
									locale={locale}
								/>
							</dd>
						</Reveal>
					))}
				</dl>
			</div>
		</section>
	);
}
