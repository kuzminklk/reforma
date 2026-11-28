/** Instagram feed seed data — real posts from @reforma_salon. */

export interface InstagramSeed {
	id: string;
	src: string;
	width: number;
	height: number;
	/** ISO date of the post. */
	date: string;
	likes: number;
	/** Russian source caption. */
	caption: string;
	permalink: string;
	/** Kind of post, kept for the feed badge. */
	kind: 'feed' | 'clips' | 'carousel';
}

export const instagramPosts = [
	{
		id: 'transfer',
		src: '/images/v2/instagram/transfer.jpg',
		width: 900,
		height: 1200,
		date: '2026-10-14',
		likes: 14,
		caption:
			'Бесплатный трансфер до салона при записи на комплекс от 200 BYN. Приезжайте как королева — логистику мы берём на себя.',
		permalink: 'https://www.instagram.com/p/DeeJK8BtIrn/',
		kind: 'feed',
	},
	{
		id: 'nasya',
		src: '/images/v2/instagram/portrait-red.jpg',
		width: 900,
		height: 1200,
		date: '2026-09-19',
		likes: 230,
		caption: 'Наша Настя и её работа: стрижка, укладка и макияж для особого вечера.',
		permalink: 'https://www.instagram.com/p/DdePm48jI_s/',
		kind: 'carousel',
	},
	{
		id: 'colouring',
		src: '/images/v2/instagram/waves-side.jpg',
		width: 901,
		height: 1200,
		date: '2026-04-24',
		likes: 38,
		caption: 'Сложное окрашивание от стилиста Reforma: мягкий блонд с растяжкой цвета.',
		permalink: 'https://www.instagram.com/p/DXghlQ1DOjE/',
		kind: 'carousel',
	},
	{
		id: 'anniversary',
		src: '/images/v2/instagram/team.jpg',
		width: 675,
		height: 1200,
		date: '2026-03-14',
		likes: 518,
		caption: '5 лет вместе! Спасибо каждому, кто был с нами эти годы.',
		permalink: 'https://www.instagram.com/p/DV4ZCoujHLw/',
		kind: 'clips',
	},
	{
		id: 'bride',
		src: '/images/v2/instagram/bride.jpg',
		width: 900,
		height: 1200,
		date: '2025-10-03',
		likes: 206,
		caption: 'Красивые клиенты салона Reforma: свадебный макияж и причёска.',
		permalink: 'https://www.instagram.com/p/DPWZiszDJwo/',
		kind: 'carousel',
	},
	{
		id: 'kids',
		src: '/images/v2/instagram/kids-bow.jpg',
		width: 960,
		height: 960,
		date: '2025-05-26',
		likes: 52,
		caption:
			'Причёски, которые подчеркнут индивидуальность, — даже для самых маленьких гостей.',
		permalink: 'https://www.instagram.com/p/DKHZrFCsOxU/',
		kind: 'carousel',
	},
	{
		id: 'care',
		src: '/images/v2/instagram/hair-wash.jpg',
		width: 675,
		height: 1200,
		date: '2025-04-07',
		likes: 23,
		caption: 'Сделано с любовью: уход, мытьё и укладка, после которых волосы не узнать.',
		permalink: 'https://www.instagram.com/p/DIIoIlNtgl0/',
		kind: 'clips',
	},
	{
		id: 'cosmetology',
		src: '/images/v2/instagram/cosmetology.jpg',
		width: 640,
		height: 1136,
		date: '2026-03-18',
		likes: 201,
		caption: 'Чувствую себя женщиной: косметология и уход за лицом в Reforma.',
		permalink: 'https://www.instagram.com/p/DWCXtNSDNL8/',
		kind: 'clips',
	},
	{
		id: 'updo',
		src: '/images/v2/instagram/updo.jpg',
		width: 901,
		height: 1200,
		date: '2025-09-14',
		likes: 34,
		caption: 'Причёска-ракушка на каре — форма, которая держится весь вечер.',
		permalink: 'https://www.instagram.com/p/DOkwGxjiK8Y/',
		kind: 'carousel',
	},
	{
		id: 'nails',
		src: '/images/v2/instagram/nails.jpg',
		width: 901,
		height: 1200,
		date: '2025-09-11',
		likes: 3,
		caption: 'Идеальный френч с долговременным покрытием — классика, которая всегда уместна.',
		permalink: 'https://www.instagram.com/p/DOddLnyjIGF/',
		kind: 'carousel',
	},
] as const;

export type InstagramId = (typeof instagramPosts)[number]['id'];
