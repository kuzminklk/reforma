import {getLocale, getTranslations} from 'next-intl/server';
import {getGallery} from '@/content';
import type {LocaleCode} from '@/content/types';
import {sectionIds} from '@/lib/site';
import {Reveal} from '@/components/ui/Reveal';
import {SectionHeading} from '@/components/ui/SectionHeading';
import {GalleryGrid} from './GalleryGrid';
import type {GalleryCopy} from './GalleryGrid';
import styles from './Gallery.module.css';

/** Portfolio: 12 real works, filter chips and an accessible lightbox. */
export default async function Gallery() {
	const locale = (await getLocale()) as LocaleCode;
	const t = await getTranslations('gallery');
	const tA11y = await getTranslations('a11y');
	const items = getGallery(locale);

	const copy: GalleryCopy = {
		filters: {
			all: t('filters.all'),
			hair: t('filters.hair'),
			color: t('filters.color'),
			nails: t('filters.nails'),
			barber: t('filters.barber'),
			kids: t('filters.kids'),
		},
		open: t('open'),
		close: t('close'),
		prev: t('prev'),
		next: t('next'),
		counter: t.raw('counter') as string,
		filterLabel: tA11y('galleryFilter'),
	};

	return (
		<section id={sectionIds.works} className="section" aria-labelledby="works-title">
			<div className="container">
				<Reveal delay={60}>
					<SectionHeading
						id="works-title"
						label={t('label')}
						title={t('title')}
						lead={t('lead')}
					/>
				</Reveal>

				<Reveal delay={120} className={styles.gridReveal}>
					<GalleryGrid items={items} copy={copy} />
				</Reveal>

				<Reveal delay={80}>
					<p className={styles.note}>{t('note')}</p>
				</Reveal>
			</div>
		</section>
	);
}
