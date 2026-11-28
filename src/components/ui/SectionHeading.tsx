import type {ReactNode} from 'react';

interface SectionHeadingProps {
	/** Chapter number, e.g. "02". */
	index?: string;
	label: string;
	title: ReactNode;
	lead?: string;
	/** Optional short note aligned to the right of the title on wide screens. */
	aside?: string;
	align?: 'left' | 'center';
	light?: boolean;
	className?: string;
	id?: string;
}

/**
 * Editorial section heading: numbered kicker, oversized title (serif italics
 * allowed inside), optional lead and aside. The title accepts ReactNode so
 * sections can accent words with `<em>`.
 */
export function SectionHeading({
	index,
	label,
	title,
	lead,
	aside,
	align = 'left',
	light = false,
	className,
	id,
}: SectionHeadingProps) {
	return (
		<header
			className={[
				'section-head',
				align === 'center' ? 'section-head--center' : '',
				className,
			]
				.filter(Boolean)
				.join(' ')}
		>
			<p className={['kicker', light ? 'kicker--light' : ''].filter(Boolean).join(' ')}>
				{index ? <span className="kicker__index">{index}</span> : null}
				<span>{label}</span>
			</p>

			<div className="section-head__top">
				<h2 className="section-head__title" id={id}>
					{title}
				</h2>
				{aside ? <p className="section-head__aside">{aside}</p> : null}
			</div>

			{lead ? <p className="section-head__lead">{lead}</p> : null}
		</header>
	);
}
