'use client';

import {useEffect, useState} from 'react';
import {ArrowUpRight} from './Icons';

interface StickyBookingProps {
	href: string;
	label: string;
	ariaLabel: string;
}

/**
 * Floating booking pill that appears once the hero has been scrolled past and
 * hides again while the contact block is on screen.
 */
export function StickyBooking({href, label, ariaLabel}: StickyBookingProps) {
	const [visible, setVisible] = useState(false);

	useEffect(() => {
		const contact = document.getElementById('contacts');
		let frame = 0;

		const update = () => {
			frame = 0;
			const pastHero = window.scrollY > window.innerHeight * 0.85;
			let contactVisible = false;
			if (contact) {
				const rect = contact.getBoundingClientRect();
				contactVisible = rect.top < window.innerHeight * 0.75 && rect.bottom > 0;
			}
			setVisible(pastHero && !contactVisible);
		};
		const onScroll = () => {
			if (frame) return;
			frame = window.requestAnimationFrame(update);
		};

		update();
		window.addEventListener('scroll', onScroll, {passive: true});
		window.addEventListener('resize', onScroll);
		return () => {
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('resize', onScroll);
			if (frame) window.cancelAnimationFrame(frame);
		};
	}, []);

	return (
		<a
			href={href}
			target="_blank"
			rel="noopener noreferrer"
			className="sticky-book"
			data-visible={visible}
			aria-label={ariaLabel}
			tabIndex={visible ? 0 : -1}
		>
			<span>{label}</span>
			<span className="sticky-book__icon" aria-hidden="true">
				<ArrowUpRight width={16} height={16} />
			</span>
		</a>
	);
}
