import {getLocale, getTranslations} from 'next-intl/server';
import {getGallery} from '@/content';
import {salon} from '@/content/salon';
import type {LocaleCode} from '@/content/types';
import {sectionIds} from '@/lib/site';
import {Button} from '@/components/ui/Button';
import {Reveal} from '@/components/ui/Reveal';
import {SectionHeading} from '@/components/ui/SectionHeading';
import {GalleryGrid} from './GalleryGrid';
import type {GalleryCopy} from './GalleryGrid';
import styles from './Gallery.module.css';

/**
 * Portfolio v2: numbered editorial header, sixteen real salon works in a
 * filterable magazine wall and an accessible lightbox. The section closes with
 * the Instagram cross-link and the client-consent note.
 */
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
			brows: t('filters.brows'),
		},
		open: t('open'),
		close: t('close'),
		prev: t('prev'),
		next: t('next'),
		counter: t.raw('counter') as string,
		filterLabel: tA11y('galleryFilter'),
	};

	return (
		<section
			id={sectionIds.works}
			className={`section section--cream ${styles.section}`}
			aria-labelledby="works-title"
		>
			<span className={styles.wash} aria-hidden="true" />

			<div className="container">
				<Reveal className={styles.head}>
					<SectionHeading
						id="works-title"
						index="04"
						label={t('label')}
						title={t('title')}
						lead={t('lead')}
					/>
				</Reveal>

				<Reveal delay={90} className={styles.body}>
					<GalleryGrid items={items} copy={copy} />
				</Reveal>

				<Reveal delay={60}>
					<div className={styles.foot}>
						<Button
							href={salon.instagram}
							external
							variant="ghost-rose"
							arrow
							className={styles.instagramCta}
						>
							{t('instagramCta')}
						</Button>
						<p className={styles.note}>
							<span className={styles.noteMark} aria-hidden="true" />
							{t('note')}
						</p>
					</div>
				</Reveal>
			</div>
		</section>
	);
}
