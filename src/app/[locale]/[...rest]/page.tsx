import {notFound} from 'next/navigation';
import {setRequestLocale} from 'next-intl/server';

interface CatchAllPageProps {
	params: Promise<{locale: string; rest: string[]}>;
}

/**
 * Catches unknown paths inside a locale (e.g. /ru/anything) and renders the
 * localized `not-found` page instead of the framework default.
 */
export default async function CatchAllPage({params}: CatchAllPageProps) {
	const {locale} = await params;
	setRequestLocale(locale);
	notFound();
}
