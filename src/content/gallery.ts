/** Portfolio seed data — salon work photographs with Russian source captions. */
import type {GalleryCategory} from './types';

export interface GallerySeed {
	id: string;
	src: string;
	width: number;
	height: number;
	category: GalleryCategory;
	alt: string;
	caption: string;
}

export const gallery = [
	{
		id: 'short-haircut',
		src: '/images/works/work-01.jpg',
		width: 960,
		height: 1280,
		category: 'hair',
		alt: 'Короткая светлая стрижка с мягкой текстурой',
		caption: 'Короткая стрижка с мягкой текстурой',
	},
	{
		id: 'sleek-bob',
		src: '/images/works/work-03.jpg',
		width: 1080,
		height: 1080,
		category: 'hair',
		alt: 'Гладкий тёмный боб',
		caption: 'Гладкий боб с зеркальным блеском',
	},
	{
		id: 'mens-cut',
		src: '/images/works/work-05.jpg',
		width: 1024,
		height: 1280,
		category: 'barber',
		alt: 'Мужская стрижка с оформленной бородой',
		caption: 'Мужская стрижка и борода',
	},
	{
		id: 'warm-blonde',
		src: '/images/works/work-06.jpg',
		width: 960,
		height: 1280,
		category: 'color',
		alt: 'Тёплый блонд с мягкими волнами',
		caption: 'Тёплый блонд с мягкими волнами',
	},
	{
		id: 'medium-length',
		src: '/images/works/work-07.jpg',
		width: 1060,
		height: 1280,
		category: 'hair',
		alt: 'Стрижка средней длины с прикорневым объёмом',
		caption: 'Стрижка средней длины',
	},
	{
		id: 'beach-waves',
		src: '/images/works/work-08.jpg',
		width: 960,
		height: 1280,
		category: 'color',
		alt: 'Длинные светлые волосы с растяжкой цвета',
		caption: 'Блонд с растяжкой цвета',
	},
	{
		id: 'highlights',
		src: '/images/works/work-09.jpg',
		width: 960,
		height: 1280,
		category: 'color',
		alt: 'Мелирование на длинных волосах',
		caption: 'Мелирование и уход',
	},
	{
		id: 'skin-fade',
		src: '/images/works/work-11.jpg',
		width: 1024,
		height: 1024,
		category: 'barber',
		alt: 'Мужская стрижка с плавным переходом',
		caption: 'Мужская стрижка с плавным переходом',
	},
	{
		id: 'pink-nails',
		src: '/images/works/work-14.jpg',
		width: 1024,
		height: 1024,
		category: 'nails',
		alt: 'Маникюр в светло-розовом оттенке',
		caption: 'Маникюр в светло-розовом оттенке',
	},
	{
		id: 'nude-nails',
		src: '/images/works/work-15.jpg',
		width: 1024,
		height: 1024,
		category: 'nails',
		alt: 'Нюдовый маникюр с покрытием',
		caption: 'Нюдовый маникюр',
	},
	{
		id: 'retro-waves',
		src: '/images/works/work-16.jpg',
		width: 1024,
		height: 1024,
		category: 'hair',
		alt: 'Ретро-волны и светлый блонд',
		caption: 'Ретро-волны и светлый блонд',
	},
	{
		id: 'kids-cut',
		src: '/images/works/work-17.jpg',
		width: 1023,
		height: 1024,
		category: 'kids',
		alt: 'Детская стрижка с текстурной чёлкой',
		caption: 'Детская стрижка',
	},
] as const;

export type GalleryId = (typeof gallery)[number]['id'];
