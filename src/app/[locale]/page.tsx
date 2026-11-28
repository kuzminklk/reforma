import type {ReactNode} from 'react';
import {setRequestLocale} from 'next-intl/server';
import Hero from '@/components/sections/Hero/Hero';
import FactStrip from '@/components/sections/FactStrip/FactStrip';
import About from '@/components/sections/About/About';
import Services from '@/components/sections/Services/Services';
import Interlude from '@/components/sections/Interlude/Interlude';
import Specialists from '@/components/sections/Specialists/Specialists';
import Gallery from '@/components/sections/Gallery/Gallery';
import InstagramFeed from '@/components/sections/Instagram/InstagramFeed';
import Reviews from '@/components/sections/Reviews/Reviews';
import Promotions from '@/components/sections/Promotions/Promotions';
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
			<FactStrip />
			<About />
			<Services />
			<Interlude />
			<Specialists />
			<Gallery />
			<InstagramFeed />
			<Reviews />
			<Promotions />
			<Contact />
		</>
	);
}

export type {ReactNode};
