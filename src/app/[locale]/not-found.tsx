import Image from 'next/image';
import {heroImages} from '@/content/images';
import {useTranslations} from 'next-intl';
import {Link} from '@/i18n/navigation';

export default function NotFound() {
	const t = useTranslations('notFound');

	return (
		<section className="section">
			<div className="container">
				<div
					style={{
						display: 'grid',
						gap: '1.5rem',
						justifyItems: 'start',
						maxWidth: '40rem',
						paddingBlock: 'clamp(3rem, 10vw, 8rem)',
					}}
				>
					<Image
						src={heroImages.waves.src}
						alt=""
						width={120}
						height={120}
						style={{borderRadius: '50%', objectFit: 'cover', objectPosition: '54% 26%'}}
						priority
					/>
					<p className="label">404</p>
					<h1 style={{fontSize: 'var(--fs-h2)'}}>{t('title')}</h1>
					<p style={{color: 'var(--text-muted)'}}>{t('text')}</p>
					<Link href="/" className="btn btn--primary">
						{t('home')}
					</Link>
				</div>
			</div>
		</section>
	);
}
