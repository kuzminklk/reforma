import type {ReactNode} from 'react';

interface SectionHeadingProps {
	label: string;
	title: ReactNode;
	lead?: string;
	align?: 'left' | 'center';
	light?: boolean;
	className?: string;
	id?: string;
}

/** Shared editorial section heading: small label, oversized title, lead. */
export function SectionHeading({
	label,
	title,
	lead,
	align = 'left',
	light = false,
	className,
	id,
}: SectionHeadingProps) {
	return (
		<header
			className={[
				'section-heading',
				align === 'center' ? 'section-heading--center' : '',
				className,
			]
				.filter(Boolean)
				.join(' ')}
		>
			<p
				className={['label', 'section-label', light ? 'label--light' : '']
					.filter(Boolean)
					.join(' ')}
			>
				{label}
			</p>
			<h2 className="section-heading__title" id={id}>
				{title}
			</h2>
			{lead ? <p className="section-heading__lead">{lead}</p> : null}
		</header>
	);
}
