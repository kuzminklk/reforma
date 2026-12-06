import type {Metadata, Viewport} from 'next';
import {Caveat, Cormorant_Garamond, Manrope} from 'next/font/google';
import {NextIntlClientProvider, hasLocale} from 'next-intl';
import {getMessages, getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing, type Locale} from '@/i18n/routing';
import {getBookingUrl} from '@/content/salon';
import {buildSalonJsonLd, getAlternates} from '@/lib/jsonld';
import {site} from '@/lib/site';
import SiteHeader from '@/components/layout/SiteHeader/SiteHeader';
import SiteFooter from '@/components/layout/SiteFooter/SiteFooter';
import {RevealObserver} from '@/components/ui/RevealObserver';
import {ScrollProgress} from '@/components/ui/ScrollProgress';
import {StickyBooking} from '@/components/ui/StickyBooking';
import '../globals.css';

type LocaleLayoutProps = {
	children: React.ReactNode;
	params: Promise<{locale: string}>;
};

const manrope = Manrope({
	subsets: ['latin', 'cyrillic'],
	variable: '--font-manrope',
	display: 'swap',
});

const caveat = Caveat({
	subsets: ['latin', 'cyrillic'],
	variable: '--font-caveat',
	display: 'swap',
});

const cormorant = Cormorant_Garamond({
	subsets: ['latin', 'cyrillic'],
	weight: ['400', '500', '600'],
	style: ['normal', 'italic'],
	variable: '--font-cormorant',
	display: 'swap',
});

const ogLocales: Record<Locale, string> = {
	ru: 'ru_RU',
	be: 'be_BY',
	en: 'en_US',
};

export function generateStaticParams() {
	return routing.locales.map((locale) => ({locale}));
}

export const viewport: Viewport = {
	width: 'device-width',
	initialScale: 1,
	themeColor: '#fbf9f5',
	colorScheme: 'light',
};

export async function generateMetadata({
	params,
}: Omit<LocaleLayoutProps, 'children'>): Promise<Metadata> {
	const {locale: requested} = await params;
	if (!hasLocale(routing.locales, requested)) return {};
	const locale = requested as Locale;
	const t = await getTranslations({locale, namespace: 'meta'});
	const title = t('title');
	const description = t('description');

	return {
		metadataBase: new URL(site.url),
		title: {default: title, template: `%s — ${site.name}`},
		description,
		applicationName: site.name,
		formatDetection: {telephone: false, address: false, email: false},
		alternates: {
			canonical: `/${locale}`,
			languages: getAlternates(),
		},
		openGraph: {
			type: 'website',
			siteName: site.name,
			title,
			description,
			url: `/${locale}`,
			locale: ogLocales[locale],
			alternateLocale: routing.locales
				.filter((item) => item !== locale)
				.map((item) => ogLocales[item]),
			images: [
				{
					url: site.ogImage,
					width: site.ogImageWidth,
					height: site.ogImageHeight,
					alt: t('ogAlt'),
				},
			],
		},
		twitter: {
			card: 'summary_large_image',
			title,
			description,
			images: [site.ogImage],
		},
		icons: {
			icon: [{url: '/icon.svg', type: 'image/svg+xml'}],
			apple: [{url: '/apple-icon.png', sizes: '180x180', type: 'image/png'}],
		},
	};
}

export default async function LocaleLayout({children, params}: LocaleLayoutProps) {
	const {locale} = await params;
	if (!hasLocale(routing.locales, locale)) {
		notFound();
	}

	setRequestLocale(locale);
	const t = await getTranslations({locale, namespace: 'a11y'});
	const ts = await getTranslations({locale, namespace: 'sticky'});
	const messages = await getMessages({locale});
	const jsonLd = buildSalonJsonLd(locale);
	const bookingHref = getBookingUrl(locale);

	return (
		<html
			lang={locale}
			className={`${manrope.variable} ${caveat.variable} ${cormorant.variable}`}
		>
			<body>
				<NextIntlClientProvider locale={locale} messages={messages}>
					<ScrollProgress />
					<a className="skip-link" href="#main">
						{t('skip')}
					</a>
					<SiteHeader />
					<main id="main">{children}</main>
					<SiteFooter />
					<StickyBooking
						href={bookingHref}
						label={ts('book')}
						ariaLabel={ts('bookAria')}
					/>
					<RevealObserver />
				</NextIntlClientProvider>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd)}}
				/>
			</body>
		</html>
	);
}
