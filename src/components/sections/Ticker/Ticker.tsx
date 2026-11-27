import {getTranslations} from 'next-intl/server';
import {Sparkle} from '@/components/ui/Icons';
import styles from './Ticker.module.css';

interface TickerGroupProps {
	items: string[];
	ariaHidden?: boolean;
}

function TickerGroup({items, ariaHidden = false}: TickerGroupProps) {
	return (
		<ul className={styles.group} aria-hidden={ariaHidden || undefined}>
			{items.map((item) => (
				<li key={item} className={styles.item}>
					<span>{item}</span>
					<Sparkle className={styles.sparkle} width={13} height={13} />
				</li>
			))}
		</ul>
	);
}

/**
 * Thin full-bleed marquee between the hero and the about section. The track is
 * duplicated so the CSS translation loops seamlessly; the second copy is
 * hidden from assistive technology. The animation is purely decorative and
 * stops under `prefers-reduced-motion`.
 */
export default async function Ticker() {
	const t = await getTranslations('ticker');
	const items = t.raw('items') as string[];

	return (
		<div className={styles.ticker}>
			<div className={styles.viewport}>
				<div className={styles.track}>
					<TickerGroup items={items} />
					<TickerGroup items={items} ariaHidden />
				</div>
			</div>
		</div>
	);
}
