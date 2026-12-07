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

/** Category id → studio / curated editorial photography. */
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
 * Services — Silke-inspired 3-band showcase:
 * 1) Pure-white header + 3 horizontal pillar cards (Hair, Coloring, Nails)
 * 2) Warm champagne "We Offer" hairline category rows + open white spa menu (61 items)
 * 3) Dual 50/50 editorial split banners for Brows & Cosmetology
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
		mistTitle: 'services',
		scriptAccent: t('script'),
		menuLead: t('lead'),
	};

	return (
		<section
			id={sectionIds.services}
			className={styles.section}
			aria-labelledby="services-title"
		>
			<div className={styles.pillarsBand}>
				<div className="container">
					<Reveal delay={40} className={styles.headWrap}>
						<SectionHeading
							id="services-title"
							index="02"
							label={t('label')}
							title={accentLastWord(t('title'))}
							align="center"
						/>
					</Reveal>
				</div>
			</div>

			<ServiceTabs categories={tabCategories} copy={copy} bookingUrl={bookingUrl} />

			<div className={styles.splitBand}>
				<div className={styles.splitGrid}>
					{additionalServices.map((extra, index) => (
						<a
							key={extra.id}
							className={`${styles.splitCard} image-zoom`}
							href={salon.instagram}
							target="_blank"
							rel="noopener noreferrer"
						>
							<Image
								src={extra.image}
								alt={extra.title}
								width={extra.width}
								height={extra.height}
								sizes="(max-width: 767px) 100vw, 50vw"
								className={styles.splitImage}
							/>
							<span className={styles.splitVeil} aria-hidden="true" />
							<span className={styles.splitContent}>
								<span className={`script ${styles.splitIndex}`} aria-hidden="true">
									{String(index + 1).padStart(2, '0')}
								</span>
								<span className={styles.splitTitle}>{extra.title}</span>
								<span className={styles.splitBottom}>
									<span className={styles.splitLead}>{extra.lead}</span>
									<span className={styles.splitCta}>
										{t('extraCta')}
										<ArrowUpRight width={14} height={14} aria-hidden="true" />
									</span>
								</span>
							</span>
							<span className="visually-hidden"> {tA11y('external')}</span>
						</a>
					))}
				</div>
			</div>

			<div className={styles.footBand}>
				<div className="container">
					<Reveal delay={60}>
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
			</div>
		</section>
	);
}
