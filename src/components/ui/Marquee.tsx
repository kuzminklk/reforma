import type {CSSProperties, ReactNode} from 'react';

interface MarqueeProps {
	items: ReactNode[];
	/** Animation duration in seconds for one full pass. */
	duration?: number;
	/** Gap between items, any CSS length. */
	gap?: string;
	tone?: 'ink' | 'light' | 'rose' | 'none';
	className?: string;
	itemClassName?: string;
}

const toneStyles: Record<NonNullable<MarqueeProps['tone']>, CSSProperties> = {
	ink: {background: 'var(--ink-950)', color: 'var(--sand-50)'},
	rose: {background: 'var(--rose-950)', color: 'var(--sand-50)'},
	light: {background: 'transparent', color: 'var(--text)'},
	none: {},
};

/**
 * Infinite CSS marquee. The duplicated track is hidden from assistive tech;
 * under `prefers-reduced-motion` the track stops and becomes scrollable.
 */
export function Marquee({
	items,
	duration = 48,
	gap = '2.75rem',
	tone = 'none',
	className,
	itemClassName,
}: MarqueeProps) {
	const style = {
		...toneStyles[tone],
		'--marquee-duration': `${duration}s`,
		'--marquee-gap': gap,
	} as CSSProperties;

	const track = (
		<div className="marquee__track" style={{gap}}>
			{items.map((item, index) => (
				<span className="marquee__item" key={index}>
					<span className={itemClassName}>{item}</span>
					<span className="marquee__dot" aria-hidden="true" />
				</span>
			))}
		</div>
	);

	return (
		<div className={['marquee', className].filter(Boolean).join(' ')} style={style}>
			{track}
			<div aria-hidden="true" className="marquee__track" style={{gap}}>
				{items.map((item, index) => (
					<span className="marquee__item" key={index}>
						<span className={itemClassName}>{item}</span>
						<span className="marquee__dot" aria-hidden="true" />
					</span>
				))}
			</div>
		</div>
	);
}
