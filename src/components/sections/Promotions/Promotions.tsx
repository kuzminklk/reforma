import Image from 'next/image';
import {getLocale, getTranslations} from 'next-intl/server';
import {getPromotions} from '@/content';
import {getBookingUrl, salon} from '@/content/salon';
import {Button} from '@/components/ui/Button';
import {Reveal} from '@/components/ui/Reveal';
import {SectionHeading} from '@/components/ui/SectionHeading';
import styles from './Promotions.module.css';

type PromotionId = 'transfer' | 'certificate';

/** Image crop per promotion, chosen so the offer is readable at a glance. */
const mediaPosition: Record<PromotionId, string> = {
	transfer: '50% 64%',
	certificate: '50% 48%',
};

/** CTA target: the transfer books through DIKIDI, certificates through Instagram. */
function getPromotionHref(id: PromotionId, locale: string): string {
	return id === 'transfer' ? getBookingUrl(locale) : salon.instagram;
}

/**
 * Promotions — a warm editorial band with the two signature offers: the free
 * taxi transfer and the gift certificates. One cream card, one rosewood card,
 * large salon photography and a single CTA each.
 */
export default async function Promotions() {
	const locale = await getLocale();
	const t = await getTranslations('promotions');
	const tA11y = await getTranslations('a11y');
	const promotions = getPromotions(locale);

	return (
		<section
			id="promotions"
			className={`section section--cream ${styles.section}`}
			aria-labelledby="promotions-title"
		>
			<span className={styles.glow} aria-hidden="true" />
			<span className={`ghost-word ${styles.ghost}`} aria-hidden="true">
				{salon.name}
			</span>
			<div className="container">
				<Reveal>
					<SectionHeading
						index="07"
						label={t('label')}
						title={t('title')}
						id="promotions-title"
					/>
				</Reveal>

				<div className={styles.cards}>
					{promotions.map((promotion, index) => (
						<Reveal key={promotion.id} delay={index * 90} className={styles.item}>
							<article
								className={styles.card}
								data-tone={index === 0 ? 'cream' : 'rose'}
							>
								<div className={styles.media}>
									<Image
										src={promotion.image.src}
										alt={promotion.title}
										fill
										sizes="(min-width: 1024px) 45vw, (min-width: 720px) 90vw, 92vw"
										style={{objectPosition: mediaPosition[promotion.id]}}
									/>
									<span className={styles.scrim} aria-hidden="true" />
									<span className={styles.index} aria-hidden="true">
										{String(index + 1).padStart(2, '0')}
									</span>
								</div>

								<div className={styles.body}>
									<hr className={`rule-rose ${styles.titleRule}`} />
									<h3 className={styles.title}>{promotion.title}</h3>
									<p className={styles.text}>{promotion.body}</p>
									<Button
										href={getPromotionHref(promotion.id, locale)}
										variant={index === 0 ? 'primary' : 'light'}
										external
										arrow
										className={styles.cta}
									>
										{promotion.action}
										<span className="visually-hidden">
											{'\u00a0'}
											{tA11y('external')}
										</span>
									</Button>
								</div>
							</article>
						</Reveal>
					))}
				</div>
			</div>
		</section>
	);
}
