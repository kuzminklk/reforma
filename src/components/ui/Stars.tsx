import {Star} from './Icons';

interface StarsProps {
	rating: number;
	className?: string;
}

/** Accessible five-star rating. */
export function Stars({rating, className}: StarsProps) {
	return (
		<span
			className={['stars', className].filter(Boolean).join(' ')}
			role="img"
			aria-label={`${rating} / 5`}
		>
			{[1, 2, 3, 4, 5].map((value) => (
				<Star key={value} style={{opacity: value <= Math.round(rating) ? 1 : 0.25}} />
			))}
		</span>
	);
}
