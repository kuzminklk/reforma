import {getLocale, getTranslations} from 'next-intl/server';
import {getAddressParts, getBookingUrl, salon} from '@/content/salon';
import type {LocaleCode} from '@/content/types';
import {sectionIds} from '@/lib/site';
import {Button} from '@/components/ui/Button';
import {ArrowUpRight, Clock, Instagram, MapPin, Phone} from '@/components/ui/Icons';
import {Reveal} from '@/components/ui/Reveal';
import styles from './Contact.module.css';

/** Contact — dark closing block: address, full week hours, phone, booking. */
export default async function Contact() {
	const locale = (await getLocale()) as LocaleCode;
	const t = await getTranslations('contact');
	const tCommon = await getTranslations('common');
	const tA11y = await getTranslations('a11y');
	const address = getAddressParts(locale);
	const bookingUrl = getBookingUrl(locale);

	return (
		<section
			id={sectionIds.contacts}
			className="section section--dark"
			data-theme="dark"
			aria-labelledby="contacts-title"
		>
			<div className="container">
				<div className={styles.top}>
					<Reveal delay={60} className={styles.intro}>
						<p className="label label--light section-label">{t('label')}</p>
						<h2 className={styles.title} id="contacts-title">
							{t('title')}
						</h2>
						<p className={styles.lead}>{t('lead')}</p>

						<div className={styles.ctaRow}>
							<Button variant="light" href={bookingUrl} external arrow>
								{t('cta')}
							</Button>
							<Button variant="ghost-light" href={salon.phoneHref}>
								{tCommon('call')}
							</Button>
						</div>

						<span className={`script ${styles.script}`} aria-hidden="true">
							{salon.name}
						</span>
					</Reveal>

					<Reveal delay={120}>
						<div className={styles.bookingCard}>
							<p className={styles.bookingLabel}>{t('bookingLabel')}</p>
							<p className={styles.bookingText}>{t('bookingText')}</p>
							<Button
								className={styles.bookingButton}
								variant="light"
								href={bookingUrl}
								external
								arrow
							>
								{tCommon('bookOnline')}
							</Button>
							<p className={styles.bookingHours}>
								<Clock width={15} height={15} />
								{tCommon('hoursShort')}
							</p>
						</div>
					</Reveal>
				</div>

				<div className={styles.facts}>
					<Reveal delay={60}>
						<div className={styles.fact}>
							<div className={styles.factHead}>
								<MapPin width={18} height={18} />
								<p className={styles.factLabel}>{t('addressLabel')}</p>
							</div>
							<p className={styles.factValue}>
								{address.street}
								<br />
								{address.city}, {address.country}
							</p>
							<a
								className={`link-arrow ${styles.factLink}`}
								href={salon.mapUrl}
								target="_blank"
								rel="noopener noreferrer"
							>
								{t('map')}
								<ArrowUpRight width={15} height={15} />
								<span className="visually-hidden">{tA11y('external')}</span>
							</a>
						</div>
					</Reveal>

					<Reveal delay={120}>
						<div className={styles.fact}>
							<div className={styles.factHead}>
								<Phone width={18} height={18} />
								<p className={styles.factLabel}>{t('phoneLabel')}</p>
							</div>
							<a className={styles.phone} href={salon.phoneHref}>
								{tCommon('phone')}
							</a>
							<hr className={styles.factDivider} />
							<div className={styles.factHead}>
								<Instagram width={18} height={18} />
								<p className={styles.factLabel}>{t('instagramLabel')}</p>
							</div>
							<a
								className={styles.socialLink}
								href={salon.instagram}
								target="_blank"
								rel="noopener noreferrer"
							>
								{salon.instagramHandle}
								<ArrowUpRight width={14} height={14} />
								<span className="visually-hidden">{tA11y('external')}</span>
							</a>
						</div>
					</Reveal>

					<Reveal delay={60} className={styles.hoursCard}>
						<div className={styles.fact}>
							<div className={styles.factHead}>
								<Clock width={18} height={18} />
								<p className={styles.factLabel}>{t('hoursLabel')}</p>
							</div>
							<ul className={styles.week}>
								{salon.hours.map((entry) => {
									const closed = entry.open === null || entry.close === null;
									return (
										<li key={entry.day} className={styles.day}>
											<span className={styles.dayName}>
												{tCommon(`days.${entry.day}`)}
											</span>
											<span className={styles.dayTime} data-closed={closed}>
												{closed
													? tCommon('closed')
													: `${entry.open}–${entry.close}`}
											</span>
										</li>
									);
								})}
							</ul>
						</div>
					</Reveal>
				</div>
			</div>
		</section>
	);
}
