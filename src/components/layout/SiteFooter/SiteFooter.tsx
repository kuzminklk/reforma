import {getLocale, getTranslations} from 'next-intl/server';
import {getServiceCategories} from '@/content';
import {getAddressParts, getBookingUrl, salon} from '@/content/salon';
import type {LocaleCode} from '@/content/types';
import {navItems, sectionIds} from '@/lib/site';
import {ArrowDown, ArrowUpRight, Clock, Instagram, MapPin, Phone} from '@/components/ui/Icons';
import {LocaleSwitcher} from '@/components/ui/LocaleSwitcher';
import styles from './SiteFooter.module.css';

/**
 * SiteFooter — the dark continuation of the contact chapter: an oversized
 * wordmark with a handwritten accent, navigation and service columns, all
 * contact details, socials, the light locale switcher and a back-to-top link.
 */
export default async function SiteFooter() {
	const locale = (await getLocale()) as LocaleCode;
	const t = await getTranslations('footer');
	const tNav = await getTranslations('nav');
	const tCommon = await getTranslations('common');
	const tA11y = await getTranslations('a11y');
	const tHero = await getTranslations('hero');
	const categories = getServiceCategories(locale);
	const address = getAddressParts(locale);
	const bookingUrl = getBookingUrl(locale);
	const year = new Date().getFullYear();
	const homeHref = `#${sectionIds.hero}`;

	return (
		<footer className={styles.footer} data-theme="dark">
			<span className={styles.roseLine} aria-hidden="true" />
			<div className="container">
				<div className={styles.masthead}>
					<div className={styles.wordmarkRow}>
						<p className={styles.wordmark}>{salon.name}</p>
						<span className={`script ${styles.script}`} aria-hidden="true">
							{tHero('script')}
						</span>
					</div>

					<div className={styles.mastheadFoot}>
						<p className={`serif ${styles.tagline}`}>{t('tagline')}</p>
						<a className={styles.toTop} href={homeHref}>
							<span>{t('toTop')}</span>
							<span className={styles.toTopIcon} aria-hidden="true">
								<ArrowDown width={16} height={16} />
							</span>
						</a>
					</div>
				</div>

				<div className={styles.columns}>
					<div className={styles.col}>
						<p className={`label ${styles.colLabel}`}>{t('social')}</p>
						<ul className={styles.socialList}>
							<li>
								<a
									className={styles.socialLink}
									href={salon.instagram}
									target="_blank"
									rel="noopener noreferrer"
								>
									<Instagram width={16} height={16} />
									<span>Instagram</span>
									<ArrowUpRight width={13} height={13} />
									<span className="visually-hidden">{tA11y('external')}</span>
								</a>
							</li>
						</ul>
						<LocaleSwitcher light className={styles.locale} />
					</div>

					<nav className={styles.col} aria-label={t('nav')}>
						<p className={`label ${styles.colLabel}`}>{t('nav')}</p>
						<ul className={styles.list}>
							{navItems.map((item) => (
								<li key={item.key}>
									<a className={styles.link} href={item.href}>
										{tNav(item.key)}
									</a>
								</li>
							))}
						</ul>
					</nav>

					<nav className={styles.col} aria-label={t('services')}>
						<p className={`label ${styles.colLabel}`}>{t('services')}</p>
						<ul className={styles.list}>
							{categories.map((category) => (
								<li key={category.id}>
									<a className={styles.link} href={`#${sectionIds.services}`}>
										{category.title}
									</a>
								</li>
							))}
						</ul>
					</nav>

					<div className={styles.col}>
						<p className={`label ${styles.colLabel}`}>{t('contacts')}</p>
						<address className={styles.contactList}>
							<a
								className={styles.contactLink}
								href={salon.mapUrl}
								target="_blank"
								rel="noopener noreferrer"
							>
								<MapPin width={16} height={16} />
								<span>
									{address.street}
									<br />
									{address.city}, {address.country}
								</span>
								<ArrowUpRight width={13} height={13} />
								<span className="visually-hidden">{tA11y('external')}</span>
							</a>
							<a className={styles.contactLink} href={salon.phoneHref}>
								<Phone width={16} height={16} />
								<span>{tCommon('phone')}</span>
							</a>
							<span className={styles.contactItem}>
								<Clock width={16} height={16} />
								<span>{tCommon('hoursShort')}</span>
							</span>
							<a
								className={styles.contactLink}
								href={bookingUrl}
								target="_blank"
								rel="noopener noreferrer"
							>
								<ArrowUpRight width={16} height={16} />
								<span>{tCommon('bookOnline')}</span>
								<span className="visually-hidden">{tA11y('external')}</span>
							</a>
						</address>
					</div>
				</div>

				<div className={styles.bottom}>
					<p className={styles.rights}>{t('rights', {year})}</p>
					<p className={styles.credits}>{t('credits')}</p>
					<p className={styles.projectCredit}>
						<span className={styles.creditPhrase}>
							{t('projectLabel')}{' '}
							<a
								className={styles.creditLink}
								href="https://digital-belarus.vercel.app/"
								target="_blank"
								rel="noopener noreferrer"
							>
								{t('projectName')}
								<span className="visually-hidden">{tA11y('external')}</span>
							</a>
						</span>
						<span className={styles.creditSep} aria-hidden="true">
							·
						</span>
						<a
							className={styles.creditLink}
							href="https://kuzminklk.vercel.app/"
							target="_blank"
							rel="noopener noreferrer"
						>
							{t('authorLabel')}
							<span className="visually-hidden">{tA11y('external')}</span>
						</a>
						<span className={styles.creditSep} aria-hidden="true">
							·
						</span>
						<a
							className={styles.creditLink}
							href="https://github.com/kuzminklk/reforma"
							target="_blank"
							rel="noopener noreferrer"
						>
							{t('sourceLabel')}
							<span className="visually-hidden">{tA11y('external')}</span>
						</a>
					</p>
				</div>
			</div>
		</footer>
	);
}
