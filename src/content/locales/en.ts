/**
 * EN content overrides — reviewed English translations of the Russian source
 * content in `src/content/*.ts`.
 */
import type {LocaleContent} from '../locale-content';

export const en: LocaleContent = {
	services: {
		'hair-01': "Women's haircut",
		'hair-02': 'Split-end trim',
		'hair-03': 'Fringe trim',
		'hair-04': 'Hair styling and updo',
		'hair-05': 'Hair wash and blow-dry',
		'hair-06': "Children's haircut (girls under 12)",
		'hair-07': "Men's haircut",
		'hair-08': 'Long haircut',
		'hair-09': "Children's haircut (ages 3–12)",
		'hair-10': 'Beard and moustache shaping',
		'hair-11': "Layered women's haircut (long, thick hair)",
		'hair-12': 'Haircut and beard combo',
		'coloring-01': 'Colourist consultation',
		'coloring-02': 'Contouring | contour colouring',
		'coloring-03': 'Highlights and toning (short hair)',
		'coloring-04': 'Root highlights and toning (full head)',
		'coloring-05': 'Root highlights and toning (partial)',
		'coloring-06': 'Highlights, shatush, balayage (long hair)',
		'coloring-07': 'Highlights, shatush, balayage (medium hair)',
		'coloring-08': 'Single-tone colouring (long hair)',
		'coloring-09': 'Single-tone colouring (medium hair)',
		'coloring-10': 'Root touch-up (single tone)',
		'coloring-11': 'Single-tone colouring (short hair)',
		'coloring-12': 'Advanced colouring (long hair)',
		'coloring-13': 'Advanced colouring (very long hair)',
		'coloring-14': 'Advanced colouring (medium hair)',
		'coloring-15': 'Hair toning',
		'nails-01': 'Nail correction and coating',
		'nails-02': 'Classic manicure',
		'nails-03': 'Japanese manicure',
		'nails-04': 'Correction or extension of one nail',
		'nails-05': 'Coating removal and classic manicure',
		'nails-06': 'Correction and coating, length 3',
		'nails-07': 'Nail art, French manicure, chrome effect',
		'massage-01': 'Anti-cellulite massage (one zone)',
		'massage-02': 'Anti-cellulite massage (two zones)',
		'massage-03': 'Full-body massage (general)',
		'massage-04': 'Massage of one zone (your choice)',
		'massage-05': 'Massage of two zones (your choice)',
		'massage-06': 'Massage of three zones (your choice)',
		'massage-07': 'Chest and abdomen massage',
		'massage-08': 'Hand massage',
		'massage-09': 'Buccal facial massage',
		'massage-10': 'Foot massage',
		'massage-11': 'Back massage (neck, chest, lower back)',
		'massage-12': 'Neck and shoulder massage',
		'massage-13': 'Arm massage',
		'massage-14': 'Lower leg and foot massage',
		'massage-15': 'Front thigh massage',
		'massage-16': 'Back thigh massage',
		'massage-17': 'Gluteal muscle massage',
		'massage-18': 'Lower back and sacrum massage',
		'massage-19': 'Thoracic spine massage',
		'endospheres-01': 'ENDOSPHERES · 30 minutes',
		'endospheres-02': 'ENDOSPHERES · 40 minutes',
		'endospheres-03': 'ENDOSPHERES · 50 minutes',
		'endospheres-04': 'ENDOSPHERES · 60 minutes',
		'endospheres-05': 'ENDOSPHERES · 70 minutes',
		'endospheres-06': 'ENDOSPHERES · 80 minutes',
		'endospheres-07': 'ENDOSPHERES · 90 minutes',
		'endospheres-08': 'Face massage (manual + device-assisted)',
	},
	categories: {
		hair: {title: 'Hair', lead: 'Haircuts and styling that hold their shape every day.'},
		coloring: {title: 'Colouring', lead: 'Blonde, toning, advanced techniques and contouring.'},
		nails: {
			title: 'Nails',
			lead: 'Manicure, coating and nail art that are gentle on the nail and cuticle.',
		},
		massage: {title: 'Massage', lead: 'Classic massage by zone and anti-cellulite programmes.'},
		endospheres: {
			title: 'ENDOSPHERES',
			lead: 'Device-assisted massage and treatments for body and face.',
		},
	},
	specialists: {
		anastasia: {
			name: 'Anastasia',
			role: 'Hair stylist and colourist',
			bio: 'Haircuts, colouring and care: helping you find the shade and shape that bring out your natural features.',
			specialties: ["Women's haircuts", 'Colouring', 'Contouring', 'Hair care'],
		},
		bozhena: {
			name: 'Bozhena',
			role: 'Nail specialist',
			bio: 'Precise manicure and coating that are gentle on the nails — from classic looks to nail art and extensions.',
			specialties: ['Manicure', 'Coating', 'Nail art', 'Extensions'],
		},
		'natalia-zhukovskaya': {
			name: 'Natallia Zhukouskaya',
			role: 'Barber',
			bio: "Men's and women's haircuts, beard and moustache shaping — precise geometry and an eye for detail.",
			specialties: ["Men's haircuts", 'Beard and moustache', "Women's haircuts"],
		},
		'inna-zhurko': {
			name: 'Inna Zhurko',
			role: 'Device-assisted massage specialist',
			bio: 'ENDOSPHERES device-assisted massage and buccal face massage — courses for tone, lymph flow and deep relaxation.',
			specialties: ['ENDOSPHERES', 'Face massage', 'Treatment courses'],
		},
		'raman-slezniak': {
			name: 'Raman Slezniak',
			role: 'Massage therapist',
			bio: 'Zone-focused massage, full-body massage and anti-cellulite programmes — always with your comfort in mind.',
			specialties: ['Body massage', 'Zone massage', 'Anti-cellulite massage'],
		},
		'natalia-yakunenskaya': {
			name: 'Natallia Yakunenskaya',
			role: 'All-round hairstylist',
			bio: "All-round haircuts for the whole family — children's, women's and men's, with styling and care.",
			specialties: ["Women's haircuts", "Children's haircuts", 'Styling'],
		},
	},
	reviews: {
		'dmitry-haircut': {
			author: 'Dmitry',
			text: 'Top-notch as always. Thank you!',
			service: "Men's haircut",
		},
		'tatiana-endospheres': {
			author: 'Tatiana Tarakhovich',
			text: 'Wonderful. A lovely atmosphere and an attentive specialist.',
			service: 'ENDOSPHERES · 40 minutes',
		},
		'yulia-bangs': {
			author: 'Yulia',
			text: 'Everything was simply unreal — beautifully done, divine, incredible. Only this specialist could make you fall in love at first sight.',
			service: 'Fringe trim',
		},
		'oksana-haircut': {
			author: 'Oksana',
			text: "Everything was top-notch as always: excellent service, and Anastasia, our stylist-colourist, is so warm, polite and a true professional. I'm delighted with my haircut.",
			service: "Women's haircut",
		},
		'marina-nails': {
			author: 'Marina',
			text: 'The work was done professionally and to a high standard. All my wishes were taken into account.',
			service: 'Nail correction and coating',
		},
		'maria-nails': {
			author: 'Maria',
			text: 'Bozhena is a true professional. I loved it.',
			service: 'Nail correction and coating',
		},
		'svetlana-styling': {
			author: 'Svetlana',
			text: 'I had my hair styled for a photo shoot. I loved it: quick, professional and very affordable. The result was a lovely surprise and the photos turned out beautifully. The atmosphere in the salon is lovely — cosy, clean, with quiet music. I left feeling rested and beautiful.',
			service: 'Hair styling and updo',
		},
		'natka-kids': {
			author: 'Natka',
			text: "Thank you for cutting my 2.5-year-old's hair: the specialist was friendly and never ignored my child when they spoke to him or showed him something. Everything was quick and neat.",
			service: "Children's haircut",
		},
	},
	gallery: {
		'waves-front': {
			alt: 'Blonde with soft waves and a blow-dry finish',
			caption: 'Blonde with soft waves',
		},
		'waves-back': {
			alt: 'Advanced colouring: a colour melt and styling',
			caption: 'Advanced colouring and styling',
		},
		'portrait-red': {
			alt: "Women's haircut and evening styling",
			caption: 'Haircut and evening styling',
		},
		'portrait-brunette': {
			alt: 'Medium-length haircut with soft curls',
			caption: 'Medium-length haircut',
		},
		'portrait-blonde': {alt: 'Warm blonde with soft waves', caption: 'Warm blonde'},
		'portrait-bob': {alt: 'Short textured bob haircut', caption: 'Short bob haircut'},
		'nails-nude': {alt: 'Nude manicure with a glossy coating', caption: 'Nude manicure'},
		'nails-white': {
			alt: 'Manicure in light shades on a milky background',
			caption: 'Manicure in light shades',
		},
		'pedicure-pink': {
			alt: 'Pedicure with a vivid pink coating',
			caption: 'Pedicure with pink coating',
		},
		'kids-bow': {
			alt: "Children's hairstyle with a braid and bow",
			caption: "Children's hairstyle with a bow",
		},
		bride: {alt: 'Bridal look: make-up and hairstyle', caption: 'Bridal look'},
		updo: {alt: 'Shell updo on a bob', caption: 'Shell updo'},
		'hair-wash': {
			alt: 'Hair care and hair wash in the salon',
			caption: 'Hair care and hair wash',
		},
		'beauty-macro': {
			alt: 'Close-up of make-up and brow styling',
			caption: 'Make-up and brows',
		},
		'men-cut': {
			alt: "Men's haircut and beard shaping",
			caption: "Men's haircut and beard",
		},
		fade: {
			alt: "Men's haircut with a smooth fade",
			caption: "Men's haircut with a fade",
		},
	},
	additionalServices: {
		brows: {
			title: 'Brows and lashes',
			lead: 'Brow shaping and tinting, lamination, lash extensions — a look that holds.',
		},
		cosmetology: {
			title: 'Cosmetology',
			lead: 'Facial treatments and professional clean-ups — skin that needs no filter.',
		},
	},
	instagram: {
		transfer: {
			caption:
				'A free transfer to the salon when you book a package from 200 BYN. Arrive like a queen — we will take care of the logistics.',
		},
		nasya: {
			caption:
				'Our Nastya and her work: a haircut, styling and make-up for a special evening.',
		},
		colouring: {
			caption: 'Advanced colouring by a Reforma stylist: soft blonde with a colour melt.',
		},
		anniversary: {
			caption: '5 years together! Thank you to everyone who has been with us along the way.',
		},
		bride: {caption: 'Beautiful Reforma clients: bridal make-up and hair.'},
		kids: {
			caption: 'Hairstyles that bring out individuality — even for our youngest guests.',
		},
		care: {
			caption: 'Made with love: care, washing and styling that leave hair transformed.',
		},
		cosmetology: {
			caption: 'I feel like a woman: cosmetology and facial care at Reforma.',
		},
		updo: {caption: 'A shell updo on a bob — a shape that holds all evening.'},
		nails: {
			caption:
				'A perfect French manicure with a long-wear coating — a classic that is always right.',
		},
	},
	promotions: {
		transfer: {
			title: 'Complimentary transfer',
			body: 'Book a package of services from 200 BYN and we will pay for your taxi to the salon: show the fare in the app and we will deduct it from your bill.',
			action: 'Book now',
		},
		certificate: {
			title: 'Gift certificate',
			body: 'Give the gift of care: a Reforma certificate for any amount — for your mum, a friend or yourself. We issue them in the salon and online.',
			action: 'Find out more',
		},
	},
};
