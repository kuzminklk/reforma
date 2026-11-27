import type {ReactNode} from 'react';
import {setRequestLocale} from 'next-intl/server';
import Hero from '@/components/sections/Hero/Hero';
import Ticker from '@/components/sections/Ticker/Ticker';
import About from '@/components/sections/About/About';
import Services from '@/components/sections/Services/Services';
import Specialists from '@/components/sections/Specialists/Specialists';
import Gallery from '@/components/sections/Gallery/Gallery';
import Reviews from '@/components/sections/Reviews/Reviews';
import Contact from '@/components/sections/Contact/Contact';

interface HomePageProps {
	params: Promise<{locale: string}>;
}

export default async function HomePage({params}: HomePageProps) {
	const {locale} = await params;
	setRequestLocale(locale);

	return (
		<>
			<Hero />
			<Ticker />
			<About />
			<Services />
			<Specialists />
			<Gallery />
			<Reviews />
			<Contact />
		</>
	);
}

export type {ReactNode};
