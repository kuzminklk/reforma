import type {CSSProperties, ReactNode} from 'react';

export type RevealVariant = 'up' | 'fade' | 'scale';

interface RevealProps {
	children: ReactNode;
	className?: string;
	/** Stagger delay in milliseconds. */
	delay?: number;
	variant?: RevealVariant;
	style?: CSSProperties;
}

/**
 * Scroll-reveal wrapper. The observer in `RevealObserver` flips `data-visible`
 * when the element enters the viewport; without JavaScript everything stays
 * visible (the hiding rules are scoped to `.js` on `<html>`).
 */
export function Reveal({children, className, delay = 0, variant = 'up', style}: RevealProps) {
	return (
		<div
			className={['reveal', className].filter(Boolean).join(' ')}
			data-reveal={String(delay)}
			data-variant={variant}
			style={delay ? ({...style, '--reveal-delay': `${delay}ms`} as CSSProperties) : style}
		>
			{children}
		</div>
	);
}

interface MaskRevealProps {
	children: ReactNode;
	className?: string;
	delay?: number;
}

/** Image / media reveal with a clip-path wipe (the editorial "curtain"). */
export function MaskReveal({children, className, delay = 0}: MaskRevealProps) {
	return (
		<div
			className={['mask-reveal', className].filter(Boolean).join(' ')}
			data-reveal={String(delay)}
			data-variant="mask"
			style={delay ? ({'--reveal-delay': `${delay}ms`} as CSSProperties) : undefined}
		>
			{children}
		</div>
	);
}
