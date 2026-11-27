'use client';

import {useCallback, useEffect, useRef, useState} from 'react';
import {Button} from '@/components/ui/Button';
import {Clock, Menu, Phone} from '@/components/ui/Icons';
import {LocaleSwitcher} from '@/components/ui/LocaleSwitcher';
import {Logo} from '@/components/ui/Logo';
import {MobileMenu} from './MobileMenu';
import styles from './SiteHeader.module.css';

export interface NavLink {
	href: string;
	label: string;
}

export interface SiteHeaderClientProps {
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
	openMenuLabel: string;
	closeMenuLabel: string;
	homeLabel: string;
}

/**
 * Client shell of the site header: tracks the scroll position (the bar gains a
 * shadow and the utility strip collapses) and owns the mobile overlay state.
 */
export function SiteHeaderClient({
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
	openMenuLabel,
	closeMenuLabel,
	homeLabel,
}: SiteHeaderClientProps) {
	const [scrolled, setScrolled] = useState(false);
	const [menuOpen, setMenuOpen] = useState(false);
	const triggerRef = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		const update = () => setScrolled(window.scrollY > 14);
		update();
		window.addEventListener('scroll', update, {passive: true});
		return () => window.removeEventListener('scroll', update);
	}, []);

	const closeMenu = useCallback((restoreFocus = true) => {
		setMenuOpen(false);
		if (restoreFocus) triggerRef.current?.focus();
	}, []);

	return (
		<>
			<header className={styles.header} data-scrolled={scrolled ? 'true' : 'false'}>
				<div className={styles.shell}>
					<div className={styles.strip}>
						<a className={styles.stripItem} href={phoneHref}>
							<Phone width={13} height={13} />
							<span>{phone}</span>
						</a>
						<p className={styles.stripItem}>
							<Clock width={13} height={13} />
							<span>{hours}</span>
						</p>
					</div>

					<div className={styles.bar}>
						<a className={styles.brand} href="#hero" aria-label={homeLabel}>
							<Logo />
						</a>

						<nav className={styles.nav} aria-label={navLabel}>
							{nav.map((item) => (
								<a key={item.href} className={styles.navLink} href={item.href}>
									{item.label}
								</a>
							))}
						</nav>

						<div className={styles.actions}>
							<LocaleSwitcher className={styles.locale} />
							<a className={styles.phone} href={phoneHref}>
								<Phone width={15} height={15} />
								<span>{phone}</span>
							</a>
							<div className={styles.ctaSlot}>
								<Button href={bookingHref} external arrow size="sm">
									{bookLabel}
								</Button>
							</div>
							<button
								ref={triggerRef}
								type="button"
								className={styles.menuButton}
								aria-label={openMenuLabel}
								aria-expanded={menuOpen}
								aria-controls={menuOpen ? 'mobile-menu' : undefined}
								onClick={() => setMenuOpen(true)}
							>
								<Menu width={20} height={20} />
							</button>
						</div>
					</div>
				</div>
			</header>

			<MobileMenu
				open={menuOpen}
				onClose={closeMenu}
				nav={nav}
				navLabel={navLabel}
				bookingHref={bookingHref}
				bookLabel={bookLabel}
				bookOnlineLabel={bookOnlineLabel}
				phone={phone}
				phoneHref={phoneHref}
				hours={hours}
				instagramHref={instagramHref}
				instagramHandle={instagramHandle}
				closeLabel={closeMenuLabel}
				homeLabel={homeLabel}
			/>
		</>
	);
}
