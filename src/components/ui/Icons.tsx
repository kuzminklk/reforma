import type {SVGProps} from 'react';

type IconProps = SVGProps<SVGSVGElement>;

const base = {
	width: 20,
	height: 20,
	viewBox: '0 0 20 20',
	fill: 'none',
	stroke: 'currentColor',
	strokeWidth: 1.5,
	strokeLinecap: 'round',
	strokeLinejoin: 'round',
	'aria-hidden': true,
	focusable: false,
} as const;

export function ArrowUpRight(props: IconProps) {
	return (
		<svg {...base} {...props}>
			<path d="M5.5 14.5 14.5 5.5" />
			<path d="M7 5.5h7.5V13" />
		</svg>
	);
}

export function ArrowRight(props: IconProps) {
	return (
		<svg {...base} {...props}>
			<path d="M3.5 10h13" />
			<path d="m11.5 5 5 5-5 5" />
		</svg>
	);
}

export function ArrowDown(props: IconProps) {
	return (
		<svg {...base} {...props}>
			<path d="M10 3.5v13" />
			<path d="m5 11.5 5 5 5-5" />
		</svg>
	);
}

export function ChevronDown(props: IconProps) {
	return (
		<svg {...base} {...props}>
			<path d="m4.5 7.5 5.5 5.5 5.5-5.5" />
		</svg>
	);
}

export function Plus(props: IconProps) {
	return (
		<svg {...base} {...props}>
			<path d="M10 3.5v13M3.5 10h13" />
		</svg>
	);
}

export function Close(props: IconProps) {
	return (
		<svg {...base} {...props}>
			<path d="m4.5 4.5 11 11M15.5 4.5l-11 11" />
		</svg>
	);
}

export function Menu(props: IconProps) {
	return (
		<svg {...base} {...props}>
			<path d="M2.5 6h15M2.5 14h15" />
		</svg>
	);
}

export function Star(props: IconProps) {
	return (
		<svg {...base} fill="currentColor" stroke="none" {...props}>
			<path d="M10 1.8l2.47 5.01 5.53.8-4 3.9.94 5.51L10 14.42 5.06 17.02 6 11.51l-4-3.9 5.53-.8L10 1.8z" />
		</svg>
	);
}

export function Phone(props: IconProps) {
	return (
		<svg {...base} {...props}>
			<path d="M6.8 3.5h-2A1.3 1.3 0 0 0 3.5 4.8c0 6.4 5.3 11.7 11.7 11.7a1.3 1.3 0 0 0 1.3-1.3v-2l-3.4-1.3-1.6 1.7a11.4 11.4 0 0 1-4.1-4.1l1.7-1.6L6.8 3.5Z" />
		</svg>
	);
}

export function MapPin(props: IconProps) {
	return (
		<svg {...base} {...props}>
			<path d="M10 17.5s5.5-4.6 5.5-9a5.5 5.5 0 1 0-11 0c0 4.4 5.5 9 5.5 9Z" />
			<circle cx="10" cy="8.4" r="2" />
		</svg>
	);
}

export function Clock(props: IconProps) {
	return (
		<svg {...base} {...props}>
			<circle cx="10" cy="10" r="7.5" />
			<path d="M10 5.8V10l3 1.8" />
		</svg>
	);
}

export function Instagram(props: IconProps) {
	return (
		<svg {...base} {...props}>
			<rect x="3" y="3" width="14" height="14" rx="4.2" />
			<circle cx="10" cy="10" r="3.4" />
			<circle cx="14" cy="6" r="0.9" fill="currentColor" stroke="none" />
		</svg>
	);
}

export function Globe(props: IconProps) {
	return (
		<svg {...base} {...props}>
			<circle cx="10" cy="10" r="7.5" />
			<path d="M2.6 10h14.8M10 2.5c2 2.1 3.1 4.7 3.1 7.5s-1.1 5.4-3.1 7.5c-2-2.1-3.1-4.7-3.1-7.5S8 4.6 10 2.5Z" />
		</svg>
	);
}

export function Sparkle(props: IconProps) {
	return (
		<svg {...base} {...props}>
			<path d="M10 2.5c.6 3.9 2.6 5.9 6.5 6.5-3.9.6-5.9 2.6-6.5 6.5-.6-3.9-2.6-5.9-6.5-6.5 3.9-.6 5.9-2.6 6.5-6.5Z" />
		</svg>
	);
}
