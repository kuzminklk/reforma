import type {ReactNode} from 'react';
import {Link} from '@/i18n/navigation';
import {ArrowUpRight} from './Icons';

type ButtonVariant =
	| 'primary'
	| 'accent'
	| 'outline'
	| 'light'
	| 'ghost-light'
	| 'rose'
	| 'ghost-rose'
	| 'on-dark';

interface ButtonProps {
	children: ReactNode;
	href?: string;
	variant?: ButtonVariant;
	size?: 'md' | 'sm' | 'lg';
	external?: boolean;
	arrow?: boolean;
	className?: string;
	ariaLabel?: string;
}

const variantClass: Record<ButtonVariant, string> = {
	primary: 'btn--primary',
	accent: 'btn--accent',
	outline: 'btn--outline',
	light: 'btn--light',
	'ghost-light': 'btn--ghost-light',
	rose: 'btn--rose',
	'ghost-rose': 'btn--ghost-rose',
	'on-dark': 'btn--on-dark',
};

const sizeClass = {md: '', sm: 'btn--sm', lg: 'btn--lg'} as const;

/**
 * Shared CTA. Renders a plain anchor for in-page hashes and external links,
 * and the locale-aware `Link` for internal routes.
 */
export function Button({
	children,
	href,
	variant = 'primary',
	size = 'md',
	external = false,
	arrow = false,
	className,
	ariaLabel,
}: ButtonProps) {
	const classes = ['btn', variantClass[variant], sizeClass[size], className]
		.filter(Boolean)
		.join(' ');

	const content = (
		<>
			<span>{children}</span>
			{arrow ? <ArrowUpRight width={16} height={16} /> : null}
		</>
	);

	if (!href) {
		return (
			<button type="button" className={classes} aria-label={ariaLabel}>
				{content}
			</button>
		);
	}

	if (external) {
		return (
			<a
				href={href}
				className={classes}
				target="_blank"
				rel="noopener noreferrer"
				aria-label={ariaLabel}
			>
				{content}
			</a>
		);
	}

	if (href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) {
		return (
			<a href={href} className={classes} aria-label={ariaLabel}>
				{content}
			</a>
		);
	}

	return (
		<Link href={href} className={classes} aria-label={ariaLabel}>
			{content}
		</Link>
	);
}
