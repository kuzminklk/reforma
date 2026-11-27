import {getLocale, getTranslations} from 'next-intl/server';
import {getBookingUrl, salon} from '@/content/salon';
import type {LocaleCode} from '@/content/types';
import {navItems} from '@/lib/site';
import {SiteHeaderClient} from './SiteHeaderClient';

/**
 * Fixed floating pill header. This server component resolves the locale and
 * every string, then hands them to the interactive shell (scroll state and the
 * mobile overlay menu). Keeping the copy resolution on the server means no
 * client bundle ever carries a message catalogue.
 */
export default async function SiteHeader() {
	const locale = (await getLocale()) as LocaleCode;
	const t = await getTranslations();

	const nav = navItems.map((item) => ({
		href: item.href,
		label: t(`nav.${item.key}`),
	}));

	return (
		<SiteHeaderClient
			nav={nav}
			navLabel={t('footer.nav')}
			bookingHref={getBookingUrl(locale)}
			bookLabel={t('common.book')}
			bookOnlineLabel={t('common.bookOnline')}
			phone={t('common.phone')}
			phoneHref={salon.phoneHref}
			hours={t('common.hoursShort')}
			instagramHref={salon.instagram}
			instagramHandle={salon.instagramHandle}
			openMenuLabel={t('a11y.openMenu')}
			closeMenuLabel={t('a11y.closeMenu')}
			homeLabel={t('a11y.toHome')}
		/>
	);
}
