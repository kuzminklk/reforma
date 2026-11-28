import Image from 'next/image';
import type {ReactNode} from 'react';
import {getLocale, getTranslations} from 'next-intl/server';
import {getAdditionalServices, getServiceCategories} from '@/content';
import {serviceImages} from '@/content/images';
import type {ImageRef} from '@/content/images';
import {getBookingUrl, salon} from '@/content/salon';
import type {LocaleCode, ServiceCategoryId} from '@/content/types';
import {formatDuration, formatPriceValue} from '@/lib/format';
import {sectionIds} from '@/lib/site';
import {Button} from '@/components/ui/Button';
import {ArrowUpRight} from '@/components/ui/Icons';
import {Reveal} from '@/components/ui/Reveal';
import {SectionHeading} from '@/components/ui/SectionHeading';
import {ServiceTabs} from './ServiceTabs';
import type {ServiceTabCategory, ServiceTabsCopy} from './ServiceTabs';
import styles from './Services.module.css';

/** Category id → v2 photography. ENDOSPHERES shares the cosmetology frame. */
const categoryImages: Record<ServiceCategoryId, ImageRef> = {
	hair: serviceImages.hair,
	coloring: serviceImages.coloring,
	nails: serviceImages.nails,
	massage: serviceImages.massage,
	endospheres: serviceImages.cosmetology,
};

/** Renders the localized title with its last word as a serif-italic rose accent. */
function accentLastWord(title: string): ReactNode {
	const words = title.trim().split(/\s+/);
	if (words.length === 1) return <em>{words[0]}</em>;
	return (
		<>
			{words.slice(0, -1).join(' ')} <em>{words[words.length - 1]}</em>
		</>
	);
}

/**
 * Services: five photography category tabs over the complete, real 61-item
 * DIKIDI price list, then the unpriced "И ещё" directions and the booking CTA.
 */
export default async function Services() {
	const locale = (await getLocale()) as LocaleCode;
	const t = await getTranslations('services');
	const tCommon = await getTranslations('common');
	const tA11y = await getTranslations('a11y');
	const categories = getServiceCategories(locale);
	const additionalServices = getAdditionalServices(locale);
	const bookingUrl = getBookingUrl(locale);
	const durationLabels = {hour: tCommon('hourUnit'), minute: tCommon('minUnit')};

	const tabCategories: ServiceTabCategory[] = categories.map((category) => {
		const paidPrices = category.services
			.filter((service) => !service.free && service.price > 0)
			.map((service) => service.price);
		const minPrice =
			paidPrices.length > 0 ? formatPriceValue(Math.min(...paidPrices), locale) : null;

		return {
			id: category.id,
			title: category.title,
			lead: category.lead,
			count: category.services.length,
			countLabel: t('count', {count: category.services.length}),
			minPrice,
			image: categoryImages[category.id],
			rows: category.services.map((service) => ({
				id: service.id,
				name: service.name,
				duration: formatDuration(service.durationMin, durationLabels),
				price: formatPriceValue(service.price, locale),
				priceFrom: service.priceFrom,
				free: service.free,
			})),
		};
	});

	const copy: ServiceTabsCopy = {
		tabsLabel: t('tabsLabel'),
		durationLabel: t('duration'),
		bookLabel: t('bookLabel'),
		fromLabel: tCommon('from'),
		freeLabel: tCommon('free'),
		currencyLabel: tCommon('currency'),
		externalLabel: tA11y('external'),
	};

	const transferThreshold = formatPriceValue(salon.signature.transferThresholdByn, locale);

	return (
		<section id={sectionIds.services} className="section" aria-labelledby="services-title">
			<div className="container">
				<div className={styles.head}>
					<Reveal delay={40}>
						<SectionHeading
							id="services-title"
							index="02"
							label={t('label')}
							title={accentLastWord(t('title'))}
							lead={t('lead')}
							aside={tCommon('servicesCount')}
						/>
					</Reveal>
					<span className={`script ${styles.script}`} aria-hidden="true">
						{t('script')}
					</span>
				</div>

				<Reveal delay={120}>
					<ServiceTabs categories={tabCategories} copy={copy} bookingUrl={bookingUrl} />
				</Reveal>

				<div className={styles.extra}>
					<Reveal delay={40}>
						<div className={styles.extraHead}>
							<h3 className={`script ${styles.extraTitle}`}>{t('extraTitle')}</h3>
							<p className={styles.extraLead}>{t('extraLead')}</p>
						</div>
					</Reveal>

					<div className={styles.extraGrid}>
						{additionalServices.map((extra, index) => (
							<Reveal
								key={extra.id}
								delay={80 + index * 70}
								className={styles.extraCell}
							>
								<a
									className={styles.extraCard}
									href={salon.instagram}
									target="_blank"
									rel="noopener noreferrer"
								>
									<span className={styles.extraMedia}>
										<Image
											src={extra.image}
											alt={extra.title}
											width={extra.width}
											height={extra.height}
											sizes="(max-width: 639px) 100vw, (max-width: 1023px) 48vw, 30vw"
										/>
										<span className={styles.extraShade} aria-hidden="true" />
										<span className={styles.extraIndex} aria-hidden="true">
											{String(index + 1).padStart(2, '0')}
										</span>
									</span>
									<span className={styles.extraBody}>
										<span className={styles.extraCardTitle}>{extra.title}</span>
										<span className={styles.extraCardLead}>{extra.lead}</span>
										<span className={styles.extraCta}>
											{t('extraCta')}
											<ArrowUpRight
												width={14}
												height={14}
												aria-hidden="true"
											/>
										</span>
									</span>
									<span className="visually-hidden"> {tA11y('external')}</span>
								</a>
							</Reveal>
						))}

						<Reveal delay={220} className={styles.extraCell}>
							<aside className={styles.transferCard}>
								<span className={styles.transferMark} aria-hidden="true">
									R
								</span>
								<p className={styles.transferKicker}>{t('transferBadge')}</p>
								<p className={styles.transferAmount}>
									<span className={styles.transferFrom}>{tCommon('from')}</span>
									<b>{transferThreshold}</b>
									<span className={styles.transferCurrency}>
										{tCommon('currency')}
									</span>
								</p>
							</aside>
						</Reveal>
					</div>
				</div>

				<Reveal delay={80}>
					<div className={styles.footer}>
						<div className={styles.notes}>
							<p className={styles.note}>{t('note')}</p>
							<p className={styles.priceNote}>{t('priceNote')}</p>
						</div>
						<div className={styles.actions}>
							<a
								className={`link-underline ${styles.allLink}`}
								href={bookingUrl}
								target="_blank"
								rel="noopener noreferrer"
							>
								{t('allServices')}
								<ArrowUpRight width={15} height={15} aria-hidden="true" />
								<span className="visually-hidden"> {tA11y('external')}</span>
							</a>
							<Button
								className={styles.bookButton}
								variant="primary"
								href={bookingUrl}
								external
								arrow
							>
								{t('bookLabel')}
							</Button>
						</div>
					</div>
				</Reveal>
			</div>
		</section>
	);
}
