import type {LocaleCode} from '@/content/types';

interface LogoProps {
	locale?: LocaleCode;
	light?: boolean;
	compact?: boolean;
	className?: string;
}

/**
 * Brand wordmark. The Cyrillic spelling «Reформа» from directory listings reads
 * as a mixed-script brand; the website uses the Latin «Reforma» wordmark in all
 * locales for recognition, with a small handwritten tagline.
 */
export function Logo({light = false, compact = false, className}: LogoProps) {
	return (
		<span
			className={['logo', light ? 'logo--light' : '', className].filter(Boolean).join(' ')}
		>
			<span className="logo__word">Reforma</span>
			{compact ? null : <span className="logo__tagline">beauty salon</span>}
		</span>
	);
}
