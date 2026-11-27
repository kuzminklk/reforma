/** Client review seed data — Russian source content (published reviews). */

export interface ReviewSeed {
	id: string;
	author: string;
	/** ISO date of the review, formatted per locale at render time. */
	date: string;
	rating: number;
	service: string;
	master: string | null;
	text: string;
	/** Review origin, kept for the "source" note in the UI. */
	source: 'dikidi' | 'google';
}

export const reviews = [
	{
		id: 'dmitry-haircut',
		author: 'Дмитрий',
		date: '2026-10-19',
		rating: 5,
		service: 'Мужская стрижка',
		master: 'Наталья Жуковская',
		text: 'Как всегда на высшем уровне. Спасибо!',
		source: 'dikidi',
	},
	{
		id: 'tatiana-endospheres',
		author: 'Тарахович Татьяна',
		date: '2026-10-16',
		rating: 5,
		service: 'ENDOSPHERES · 40 минут',
		master: 'Инна Журко',
		text: 'Прекрасно. Приятная атмосфера и внимательный мастер.',
		source: 'dikidi',
	},
	{
		id: 'yulia-bangs',
		author: 'Юля',
		date: '2026-10-15',
		rating: 5,
		service: 'Стрижка челки',
		master: 'Анастасия',
		text: 'Всё просто нереально качественно, божественно и невероятно. Только этот мастер мог влюбить с первого взгляда.',
		source: 'dikidi',
	},
	{
		id: 'oksana-haircut',
		author: 'Оксана',
		date: '2026-10-06',
		rating: 5,
		service: 'Женская стрижка',
		master: 'Анастасия',
		text: 'Всё как всегда на высоте: сервис отличный, очень приятная, вежливая и профессионал своего дела стилист-колорист Анастасия. Стрижкой очень довольна.',
		source: 'dikidi',
	},
	{
		id: 'marina-nails',
		author: 'Марина',
		date: '2026-08-14',
		rating: 5,
		service: 'Коррекция и покрытие ногтей',
		master: 'Божена',
		text: 'Работа выполнена профессионально и качественно. Все пожелания клиента учтены.',
		source: 'dikidi',
	},
	{
		id: 'maria-nails',
		author: 'Мария',
		date: '2025-12-27',
		rating: 5,
		service: 'Коррекция и покрытие ногтей',
		master: 'Божена',
		text: 'Божена — профессионал своего дела. Очень понравилось.',
		source: 'dikidi',
	},
	{
		id: 'svetlana-styling',
		author: 'Светлана',
		date: '2025-07-10',
		rating: 5,
		service: 'Укладка волос и причёска',
		master: null,
		text: 'Делала причёску для фотосессии. Очень понравилось: быстро, профессионально и совсем недорого. Результат приятно порадовал, фотографии получились чудесные. Атмосфера в салоне приятная, уютно, чисто, негромкая музыка. Отдохнула душой и вышла красивая.',
		source: 'google',
	},
	{
		id: 'natka-kids',
		author: 'Натка',
		date: '2024-11-15',
		rating: 5,
		service: 'Стрижка детская',
		master: null,
		text: 'Спасибо ребятам за стрижку ребёнку 2,5 лет: специалист общительный, не игнорировал, когда ребёнок к нему обращался и что-то показывал. Всё быстро и аккуратно.',
		source: 'google',
	},
] as const;

export type ReviewId = (typeof reviews)[number]['id'];
