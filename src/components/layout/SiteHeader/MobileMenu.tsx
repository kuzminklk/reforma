'use client';

import type {CSSProperties} from 'react';
import {useEffect, useRef} from 'react';
import {Button} from '@/components/ui/Button';
import {ArrowUpRight, Clock, Close, Instagram, Phone} from '@/components/ui/Icons';
import {Logo} from '@/components/ui/Logo';
import type {NavLink} from './SiteHeaderClient';
import styles from './MobileMenu.module.css';

interface MobileMenuProps {
	open: boolean;
	onClose: (restoreFocus?: boolean) => void;
	nav: NavLink[];
	navLabel: string;
	bookingHref: string;
	bookLabel: string;
	bookOnlineLabel: string;
	phone: string;
	phoneHref: string;
	hours: string;
	instagramHref: string;
	instagramHandle: string;
	closeLabel: string;
	homeLabel: string;
}

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Full-screen mobile navigation overlay: locks the page scroll, traps focus,
 * closes on Escape / backdrop / link activation and hands focus back to the
 * trigger through `onClose(true)`.
 */
export function MobileMenu({
	open,
	onClose,
	nav,
	navLabel,
	bookingHref,
	bookLabel,
	bookOnlineLabel,
	phone,
	phoneHref,
	hours,
	instagramHref,
	instagramHandle,
	closeLabel,
	homeLabel,
}: MobileMenuProps) {
	const panelRef = useRef<HTMLDivElement>(null);
	const closeRef = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		if (!open) return;

		const body = document.body;
		const previousOverflow = body.style.overflow;
		const previousPaddingRight = body.style.paddingRight;
		const scrollbar = window.innerWidth - document.documentElement.clientWidth;

		body.style.overflow = 'hidden';
		if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;
		closeRef.current?.focus();

		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') {
				event.preventDefault();
				onClose(true);
				return;
			}
			if (event.key !== 'Tab' || !panelRef.current) return;

			const focusable = Array.from(
				panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE),
			).filter((node) => node.offsetParent !== null);
			if (focusable.length === 0) return;

			const first = focusable[0];
			const last = focusable[focusable.length - 1];
			const active = document.activeElement;

			if (event.shiftKey && (active === first || !panelRef.current.contains(active))) {
				event.preventDefault();
				last.focus();
			} else if (!event.shiftKey && active === last) {
				event.preventDefault();
				first.focus();
			}
		};

		document.addEventListener('keydown', onKeyDown);
		return () => {
			body.style.overflow = previousOverflow;
			body.style.paddingRight = previousPaddingRight;
			document.removeEventListener('keydown', onKeyDown);
		};
	}, [open, onClose]);

	if (!open) return null;

	return (
		<div
			id="mobile-menu"
			className={styles.root}
			role="dialog"
			aria-modal="true"
			aria-label={navLabel}
		>
			<div className={styles.backdrop} aria-hidden="true" onClick={() => onClose(true)} />

			<div className={styles.panel} ref={panelRef}>
				<div className={styles.top}>
					<a
						className={styles.brand}
						href="#hero"
						aria-label={homeLabel}
						onClick={() => onClose(false)}
					>
						<Logo />
					</a>
					<button
						ref={closeRef}
						type="button"
						className={styles.close}
						aria-label={closeLabel}
						onClick={() => onClose(true)}
					>
						<Close width={20} height={20} />
					</button>
				</div>

				<nav className={styles.nav} aria-label={navLabel}>
					<ul className={styles.navList}>
						{nav.map((item, index) => (
							<li key={item.href}>
								<a
									className={styles.navLink}
									href={item.href}
									style={{'--i': index} as CSSProperties}
									onClick={() => onClose(false)}
								>
									<span className={styles.navIndex} aria-hidden="true">
										{String(index + 1).padStart(2, '0')}
									</span>
									<span>{item.label}</span>
									<ArrowUpRight
										width={16}
										height={16}
										className={styles.navArrow}
									/>
								</a>
							</li>
						))}
					</ul>
				</nav>

				<div className={styles.aside}>
					<Button className={styles.book} href={bookingHref} external arrow>
						{bookLabel}
					</Button>
					<p className={styles.hint}>{bookOnlineLabel}</p>
					<div className={styles.contacts}>
						<a className={styles.contact} href={phoneHref}>
							<Phone width={15} height={15} />
							<span>{phone}</span>
						</a>
						<p className={styles.contact}>
							<Clock width={15} height={15} />
							<span>{hours}</span>
						</p>
						<a
							className={styles.contact}
							href={instagramHref}
							target="_blank"
							rel="noopener noreferrer"
						>
							<Instagram width={15} height={15} />
							<span>{instagramHandle}</span>
						</a>
					</div>
				</div>
			</div>
		</div>
	);
}
