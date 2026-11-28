/** Portfolio seed data — real salon work from the salon's Instagram and DIKIDI. */
import type {GalleryCategory} from './types';

export interface GallerySeed {
	id: string;
	src: string;
	width: number;
	height: number;
	category: GalleryCategory;
	/** Russian source alt text. */
	alt: string;
	/** Russian source caption. */
	caption: string;
}

export const gallery = [
	{
		id: 'waves-front',
		src: '/images/v2/gallery/waves-front.jpg',
		width: 1201,
		height: 1600,
		category: 'hair',
		alt: 'Блонд с мягкими волнами и укладкой',
		caption: 'Блонд с мягкими волнами',
	},
	{
		id: 'waves-back',
		src: '/images/v2/gallery/waves-back.jpg',
		width: 1201,
		height: 1600,
		category: 'color',
		alt: 'Сложное окрашивание: растяжка цвета и укладка',
		caption: 'Сложное окрашивание и укладка',
	},
	{
		id: 'portrait-red',
		src: '/images/v2/gallery/portrait-red.jpg',
		width: 1200,
		height: 1600,
		category: 'hair',
		alt: 'Женская стрижка и вечерняя укладка',
		caption: 'Стрижка и вечерняя укладка',
	},
	{
		id: 'portrait-brunette',
		src: '/images/v2/gallery/portrait-brunette.jpg',
		width: 1245,
		height: 1600,
		category: 'hair',
		alt: 'Стрижка средней длины с мягкими локонами',
		caption: 'Стрижка средней длины',
	},
	{
		id: 'portrait-blonde',
		src: '/images/v2/gallery/portrait-blonde.jpg',
		width: 1200,
		height: 1600,
		category: 'color',
		alt: 'Тёплый блонд с мягкими волнами',
		caption: 'Тёплый блонд',
	},
	{
		id: 'portrait-bob',
		src: '/images/v2/gallery/portrait-bob.jpg',
		width: 1200,
		height: 1312,
		category: 'hair',
		alt: 'Короткая стрижка боб с текстурой',
		caption: 'Короткая стрижка боб',
	},
	{
		id: 'nails-nude',
		src: '/images/v2/gallery/nails-nude.jpg',
		width: 1050,
		height: 1400,
		category: 'nails',
		alt: 'Нюдовый маникюр с глянцевым покрытием',
		caption: 'Нюдовый маникюр',
	},
	{
		id: 'nails-white',
		src: '/images/v2/gallery/nails-white.jpg',
		width: 788,
		height: 1400,
		category: 'nails',
		alt: 'Маникюр в светлых оттенках на молочном фоне',
		caption: 'Маникюр в светлых оттенках',
	},
	{
		id: 'pedicure-pink',
		src: '/images/v2/gallery/pedicure-pink.jpg',
		width: 720,
		height: 960,
		category: 'nails',
		alt: 'Педикюр с ярким розовым покрытием',
		caption: 'Педикюр с розовым покрытием',
	},
	{
		id: 'kids-bow',
		src: '/images/v2/gallery/kids-bow.jpg',
		width: 960,
		height: 960,
		category: 'kids',
		alt: 'Детская причёска с косичкой и бантом',
		caption: 'Детская причёска с бантом',
	},
	{
		id: 'bride',
		src: '/images/v2/gallery/bride.jpg',
		width: 900,
		height: 1200,
		category: 'hair',
		alt: 'Свадебный образ: макияж и причёска',
		caption: 'Свадебный образ',
	},
	{
		id: 'updo',
		src: '/images/v2/gallery/updo.jpg',
		width: 1047,
		height: 1400,
		category: 'hair',
		alt: 'Причёска-ракушка на каре',
		caption: 'Причёска-ракушка',
	},
	{
		id: 'hair-wash',
		src: '/images/v2/gallery/hair-wash.jpg',
		width: 720,
		height: 1024,
		category: 'hair',
		alt: 'Уход и мытьё головы в салоне',
		caption: 'Уход и мытьё головы',
	},
	{
		id: 'beauty-macro',
		src: '/images/v2/gallery/beauty-macro.jpg',
		width: 1050,
		height: 1400,
		category: 'brows',
		alt: 'Макро-снимок макияжа и оформления бровей',
		caption: 'Макияж и брови',
	},
	{
		id: 'men-cut',
		src: '/images/v2/gallery/men-cut.jpg',
		width: 1024,
		height: 1280,
		category: 'barber',
		alt: 'Мужская стрижка и оформление бороды',
		caption: 'Мужская стрижка и борода',
	},
	{
		id: 'fade',
		src: '/images/v2/gallery/fade.jpg',
		width: 1024,
		height: 1024,
		category: 'barber',
		alt: 'Мужская стрижка с плавным переходом',
		caption: 'Мужская стрижка с переходом',
	},
] as const;

export type GalleryId = (typeof gallery)[number]['id'];
