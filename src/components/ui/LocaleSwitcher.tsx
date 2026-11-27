'use client';

import {useEffect, useRef, useState} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {usePathname, useRouter} from '@/i18n/navigation';
import {localeNames, locales, type Locale} from '@/i18n/routing';
import {ChevronDown, Globe} from './Icons';

interface LocaleSwitcherProps {
	light?: boolean;
	className?: string;
}

/**
 * Accessible locale switcher: a pill button with a popover list of the three
 * site languages. Keeps the current pathname and switches only the locale.
 */
export function LocaleSwitcher({light = false, className}: LocaleSwitcherProps) {
	const locale = useLocale() as Locale;
	const t = useTranslations('a11y');
	const pathname = usePathname();
	const router = useRouter();
	const [open, setOpen] = useState(false);
	const rootRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (!open) return;

		const onPointerDown = (event: MouseEvent | TouchEvent) => {
			const target = event.target as Node | null;
			if (rootRef.current && target && !rootRef.current.contains(target)) {
				setOpen(false);
			}
		};
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') setOpen(false);
		};

		document.addEventListener('mousedown', onPointerDown);
		document.addEventListener('touchstart', onPointerDown);
		document.addEventListener('keydown', onKeyDown);
		return () => {
			document.removeEventListener('mousedown', onPointerDown);
			document.removeEventListener('touchstart', onPointerDown);
			document.removeEventListener('keydown', onKeyDown);
		};
	}, [open]);

	const selectLocale = (next: (typeof locales)[number]) => {
		setOpen(false);
		if (next === locale) return;
		router.replace(pathname, {locale: next});
	};

	return (
		<div
			ref={rootRef}
			className={['locale-switcher', light ? 'locale-switcher--light' : '', className]
				.filter(Boolean)
				.join(' ')}
		>
			<button
				type="button"
				className="locale-switcher__trigger"
				aria-expanded={open}
				aria-haspopup="listbox"
				aria-label={`${t('language')}: ${localeNames[locale].native}`}
				onClick={() => setOpen((value) => !value)}
			>
				<Globe width={16} height={16} />
				<span className="locale-switcher__current">{localeNames[locale].short}</span>
				<ChevronDown
					width={14}
					height={14}
					className="locale-switcher__chevron"
					data-open={open}
				/>
			</button>

			{open ? (
				<ul className="locale-switcher__menu" role="listbox" aria-label={t('language')}>
					{locales.map((item) => (
						<li key={item} role="none">
							<button
								type="button"
								role="option"
								aria-selected={item === locale}
								className="locale-switcher__option"
								onClick={() => selectLocale(item)}
							>
								<span>{localeNames[item].native}</span>
								<span className="locale-switcher__short">
									{localeNames[item].short}
								</span>
							</button>
						</li>
					))}
				</ul>
			) : null}
		</div>
	);
}
