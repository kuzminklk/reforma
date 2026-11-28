/** Team seed data — Russian source content. */

export interface SpecialistSeed {
	id: string;
	name: string;
	role: string;
	bio: string;
	specialties: string[];
	rating: number;
	ratingsCount: number;
	reviewsCount: number;
	/** DIKIDI master page path, used to deep-link the booking flow. */
	bookingPath: string;
}

export const specialists = [
	{
		id: 'anastasia',
		name: 'Анастасия',
		role: 'Стилист-колорист',
		bio: 'Стрижки, окрашивания и уход: помогает найти оттенок и форму, которые подчёркивают именно вашу внешность.',
		specialties: ['Женские стрижки', 'Окрашивание', 'Контуринг', 'Уход'],
		rating: 5,
		ratingsCount: 26,
		reviewsCount: 11,
		bookingPath: '/ru/profile/1901941/master/4112518',
		workImage: {src: '/images/v2/gallery/portrait-bob.jpg', width: 1200, height: 1600},
	},
	{
		id: 'bozhena',
		name: 'Божена',
		role: 'Мастер ногтевого сервиса',
		bio: 'Аккуратный маникюр и покрытие без микротравм — от классики до дизайна и наращивания.',
		specialties: ['Маникюр', 'Покрытие', 'Дизайн', 'Наращивание'],
		rating: 5,
		ratingsCount: 28,
		reviewsCount: 4,
		bookingPath: '/ru/profile/1901941/master/4093514',
		workImage: {src: '/images/v2/gallery/nails-nude.jpg', width: 1050, height: 1400},
	},
	{
		id: 'natalia-zhukovskaya',
		name: 'Наталья Жуковская',
		role: 'Барбер',
		bio: 'Мужские и женские стрижки, оформление бороды и усов — точная геометрия и внимание к деталям.',
		specialties: ['Мужские стрижки', 'Борода и усы', 'Женские стрижки'],
		rating: 5,
		ratingsCount: 38,
		reviewsCount: 12,
		bookingPath: '/ru/profile/1901941/master/4156475',
		workImage: {src: '/images/v2/gallery/men-cut.jpg', width: 1024, height: 1280},
	},
	{
		id: 'inna-zhurko',
		name: 'Инна Журко',
		role: 'Мастер аппаратного массажа',
		bio: 'Аппаратный массаж ENDOSPHERES и буккальный массаж лица — курсы для тонуса, лимфотока и отдыха.',
		specialties: ['ENDOSPHERES', 'Массаж лица', 'Курсы процедур'],
		rating: 5,
		ratingsCount: 34,
		reviewsCount: 20,
		bookingPath: '/ru/profile/1901941/master/4093644',
		workImage: {src: '/images/v2/services/massage.jpg', width: 1400, height: 933},
	},
	{
		id: 'raman-slezniak',
		name: 'Роман Слёзник',
		role: 'Массажист',
		bio: 'Массаж по зонам, общий массаж тела и антицеллюлитные программы — с вниманием к вашему комфорту.',
		specialties: ['Массаж тела', 'Массаж по зонам', 'Антицеллюлитный массаж'],
		rating: 5,
		ratingsCount: 0,
		reviewsCount: 0,
		bookingPath: '/ru/profile/1901941/master/4432648',
		workImage: {src: '/images/v2/editorial/massage-bw.jpg', width: 1600, height: 1035},
	},
	{
		id: 'natalia-yakunenskaya',
		name: 'Наталья Якуненская',
		role: 'Парикмахер-универсал',
		bio: 'Универсальные стрижки для всей семьи — от детских до женских и мужских, с укладкой и уходом.',
		specialties: ['Женские стрижки', 'Детские стрижки', 'Укладка'],
		rating: 5,
		ratingsCount: 2,
		reviewsCount: 0,
		bookingPath: '/ru/profile/1901941/master/4328209',
		workImage: {src: '/images/v2/gallery/portrait-brunette.jpg', width: 1245, height: 1600},
	},
] as const;

export type SpecialistId = (typeof specialists)[number]['id'];
