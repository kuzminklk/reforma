import {getLocale, getTranslations} from 'next-intl/server';
import {getServiceCategories} from '@/content';
import {getAddressParts, salon} from '@/content/salon';
import type {LocaleCode} from '@/content/types';
import {navItems, sectionIds} from '@/lib/site';
import {Clock, Instagram, MapPin, Phone, ArrowDown} from '@/components/ui/Icons';
import {LocaleSwitcher} from '@/components/ui/LocaleSwitcher';
import {Logo} from '@/components/ui/Logo';
import styles from './SiteFooter.module.css';

/** Dark site footer: brand, navigation, service categories and contacts. */
export default async function SiteFooter() {
	const locale = (await getLocale()) as LocaleCode;
	const t = await getTranslations('footer');
	const tNav = await getTranslations('nav');
	const tCommon = await getTranslations('common');
	const tA11y = await getTranslations('a11y');
	const categories = getServiceCategories(locale);
	const address = getAddressParts(locale);
	const year = new Date().getFullYear();
	const homeHref = `#${sectionIds.hero}`;

	return (
		<footer className={styles.footer} data-theme="dark">
			<div className="container">
				<div className={styles.top}>
					<div className={styles.brand}>
						<a className={styles.logoLink} href={homeHref} aria-label={tA11y('toHome')}>
							<Logo light />
						</a>
						<p className={styles.tagline}>{t('tagline')}</p>

						<div className={styles.social}>
							<p className={styles.colLabel}>{t('social')}</p>
							<a
								className={styles.socialLink}
								href={salon.instagram}
								target="_blank"
								rel="noopener noreferrer"
							>
								<Instagram width={16} height={16} />
								{salon.instagramHandle}
								<span className="visually-hidden">{tA11y('external')}</span>
							</a>
						</div>

						<LocaleSwitcher light className={styles.locale} />
					</div>

					<nav className={styles.col} aria-label={t('nav')}>
						<p className={styles.colLabel}>{t('nav')}</p>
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
						<p className={styles.colLabel}>{t('services')}</p>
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
						<p className={styles.colLabel}>{t('contacts')}</p>
						<ul className={styles.contactList}>
							<li className={styles.contactItem}>
								<Phone width={16} height={16} />
								<a className={styles.contactLink} href={salon.phoneHref}>
									{tCommon('phone')}
								</a>
							</li>
							<li className={styles.contactItem}>
								<MapPin width={16} height={16} />
								<a
									className={styles.contactLink}
									href={salon.mapUrl}
									target="_blank"
									rel="noopener noreferrer"
								>
									{address.street}, {address.city}
									<span className="visually-hidden">{tA11y('external')}</span>
								</a>
							</li>
							<li className={styles.contactItem}>
								<Clock width={16} height={16} />
								<span>{tCommon('hoursShort')}</span>
							</li>
						</ul>
					</div>
				</div>

				<div className={styles.bottom}>
					<p className={styles.rights}>{t('rights', {year})}</p>
					<p className={styles.credits}>{t('credits')}</p>
					<a className={styles.toTop} href={homeHref} aria-label={t('toTop')}>
						<ArrowDown width={18} height={18} />
					</a>
				</div>
			</div>
		</footer>
	);
}
