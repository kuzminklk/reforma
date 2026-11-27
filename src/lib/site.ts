/** Site-wide, language-independent constants. */
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;

export const site = {
	name: 'Reforma',
	url:
		process.env.NEXT_PUBLIC_SITE_URL ??
		(vercelHost ? `https://${vercelHost}` : 'https://reforma-salon.vercel.app'),
	description:
		'Beauty salon Reforma in Volkovysk, Belarus — haircuts, colouring, nails and massage.',
	ogImage: '/og/reforma-og.jpg',
	ogImageWidth: 1200,
	ogImageHeight: 630,
} as const;

/** Anchor ids of the single-page site sections. */
export const sectionIds = {
	hero: 'hero',
	about: 'about',
	services: 'services',
	team: 'team',
	works: 'works',
	reviews: 'reviews',
	contacts: 'contacts',
} as const;

export const navItems = [
	{key: 'about', href: `#${sectionIds.about}`},
	{key: 'services', href: `#${sectionIds.services}`},
	{key: 'team', href: `#${sectionIds.team}`},
	{key: 'works', href: `#${sectionIds.works}`},
	{key: 'reviews', href: `#${sectionIds.reviews}`},
	{key: 'contacts', href: `#${sectionIds.contacts}`},
] as const;

export type NavKey = (typeof navItems)[number]['key'];
