import {getLocale, getTranslations} from 'next-intl/server';
import {getServiceCategories} from '@/content';
import {getBookingUrl} from '@/content/salon';
import type {LocaleCode} from '@/content/types';
import {formatDuration, formatPriceValue} from '@/lib/format';
import {sectionIds} from '@/lib/site';
import {Button} from '@/components/ui/Button';
import {ArrowUpRight} from '@/components/ui/Icons';
import {Reveal} from '@/components/ui/Reveal';
import {SectionHeading} from '@/components/ui/SectionHeading';
import {ServiceTabs} from './ServiceTabs';
import type {ServiceTabCategory, ServiceTabsCopy} from './ServiceTabs';
import styles from './Services.module.css';

/** Services: five category tabs over the complete, real 61-item price list. */
export default async function Services() {
	const locale = (await getLocale()) as LocaleCode;
	const t = await getTranslations('services');
	const tCommon = await getTranslations('common');
	const tA11y = await getTranslations('a11y');
	const categories = getServiceCategories(locale);
	const bookingUrl = getBookingUrl(locale);
	const durationLabels = {hour: tCommon('hourUnit'), minute: tCommon('minUnit')};

	const tabCategories: ServiceTabCategory[] = categories.map((category) => ({
		id: category.id,
		title: category.title,
		lead: category.lead,
		count: category.services.length,
		rows: category.services.map((service) => ({
			id: service.id,
			name: service.name,
			duration: formatDuration(service.durationMin, durationLabels),
			price: formatPriceValue(service.price, locale),
			priceFrom: service.priceFrom,
			free: service.free,
		})),
	}));

	const copy: ServiceTabsCopy = {
		tabsLabel: t('tabsLabel'),
		durationLabel: t('duration'),
		bookLabel: t('bookLabel'),
		fromLabel: tCommon('from'),
		freeLabel: tCommon('free'),
		currencyLabel: tCommon('currency'),
	};

	return (
		<section id={sectionIds.services} className="section" aria-labelledby="services-title">
			<div className="container">
				<Reveal delay={60}>
					<div className={styles.head}>
						<SectionHeading
							id="services-title"
							label={t('label')}
							title={t('title')}
							lead={t('lead')}
						/>
						<span className={`script ${styles.script}`} aria-hidden="true">
							{t('script')}
						</span>
					</div>
				</Reveal>

				<Reveal delay={120}>
					<ServiceTabs categories={tabCategories} copy={copy} bookingUrl={bookingUrl} />
				</Reveal>

				<Reveal delay={80}>
					<div className={styles.footer}>
						<div className={styles.notes}>
							<p className={styles.note}>{t('note')}</p>
							<p className={styles.priceNote}>{t('priceNote')}</p>
						</div>
						<div className={styles.actions}>
							<a
								className="link-arrow"
								href={bookingUrl}
								target="_blank"
								rel="noopener noreferrer"
							>
								{t('allServices')}
								<ArrowUpRight width={15} height={15} />
								<span className="visually-hidden">{tA11y('external')}</span>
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
