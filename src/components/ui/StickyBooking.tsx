'use client';

import {useEffect, useState} from 'react';
import {ArrowUpRight} from './Icons';

interface StickyBookingProps {
	href: string;
	label: string;
	ariaLabel: string;
}

/**
 * Floating booking pill that appears once the hero has been scrolled past.
 * It hides while the contact block is on screen and whenever another booking
 * link sits underneath its bottom-right zone, so it never covers a real CTA.
 */
export function StickyBooking({href, label, ariaLabel}: StickyBookingProps) {
	const [visible, setVisible] = useState(false);

	useEffect(() => {
		let frame = 0;

		const overlapsPillZone = (rect: DOMRect) => {
			const zone = {
				left: window.innerWidth - 340,
				right: window.innerWidth,
				top: window.innerHeight - 180,
				bottom: window.innerHeight,
			};
			return (
				rect.right > zone.left &&
				rect.left < zone.right &&
				rect.bottom > zone.top &&
				rect.top < zone.bottom
			);
		};

		const update = () => {
			frame = 0;
			const pastHero = window.scrollY > window.innerHeight * 0.85;

			const contact = document.getElementById('contacts');
			let contactVisible = false;
			if (contact) {
				const rect = contact.getBoundingClientRect();
				contactVisible = rect.top < window.innerHeight * 0.75 && rect.bottom > 0;
			}

			// The footer carries its own credits and links, so step aside there too.
			const footer = document.querySelector('footer');
			const footerVisible = footer
				? footer.getBoundingClientRect().top < window.innerHeight * 0.9
				: false;

			// Hide when another booking/contact CTA is under the floating pill.
			let covered = false;
			if (pastHero && !contactVisible) {
				const links = document.querySelectorAll<HTMLAnchorElement>(
					'a[href*="dikidi"], a[href*="instagram.com/reforma_salon"]',
				);
				for (const link of links) {
					if (link.classList.contains('sticky-book')) continue;
					const rect = link.getBoundingClientRect();
					if (rect.width === 0 || rect.height === 0) continue;
					if (rect.top > window.innerHeight || rect.bottom < 0) continue;
					if (overlapsPillZone(rect)) {
						covered = true;
						break;
					}
				}
			}

			setVisible(pastHero && !contactVisible && !footerVisible && !covered);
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
