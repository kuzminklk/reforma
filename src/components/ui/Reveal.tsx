import type {CSSProperties, ReactNode} from 'react';

interface RevealProps {
	children: ReactNode;
	className?: string;
	/** Stagger delay in milliseconds. */
	delay?: number;
	style?: CSSProperties;
}

/**
 * Fades content in when it enters the viewport. Content is visible without
 * JavaScript because the hiding rules are scoped to `.js` on `<html>`.
 */
export function Reveal({children, className, delay = 0, style}: RevealProps) {
	return (
		<div
			className={['reveal', className].filter(Boolean).join(' ')}
			data-reveal={delay ? String(delay) : undefined}
			style={
				delay
					? ({...style, '--reveal-delay': `${delay}ms`} as CSSProperties)
					: style
			}
		>
			{children}
		</div>
	);
}
