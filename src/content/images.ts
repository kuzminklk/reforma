/** Editorial imagery references (v2 art direction). */

export interface ImageRef {
	src: string;
	width: number;
	height: number;
}

/** Hero portrait — client with a soft hairstyle. */
export const heroMain: ImageRef = {
	src: '/images/v2/hero/hero-main.jpg',
	width: 1127,
	height: 2000,
};

/** Dark editorial beauty portrait (stock, see docs/content/sources.md). */
export const heroMood: ImageRef = {
	src: '/images/v2/hero/hero-mood.jpg',
	width: 1067,
	height: 1600,
};

/** Blonde waves in the salon’s rose studio. */
export const heroWaves: ImageRef = {
	src: '/images/v2/hero/hero-waves.jpg',
	width: 1351,
	height: 1800,
};

export const heroSide: ImageRef = {
	src: '/images/v2/hero/hero-side.jpg',
	width: 1201,
	height: 1600,
};

/** The Reforma team in front of the salon. */
export const aboutTeam: ImageRef = {
	src: '/images/v2/about/team.jpg',
	width: 1012,
	height: 1800,
};

export const aboutInterior: ImageRef = {
	src: '/images/v2/about/interior.jpg',
	width: 900,
	height: 1600,
};

export const aboutProcess: ImageRef = {
	src: '/images/v2/about/process.jpg',
	width: 720,
	height: 972,
};

export const aboutPortrait: ImageRef = {
	src: '/images/v2/about/portrait.jpg',
	width: 1067,
	height: 1600,
};

export const serviceHair: ImageRef = {
	src: '/images/v2/services/hair.jpg',
	width: 1050,
	height: 1400,
};

export const serviceColoring: ImageRef = {
	src: '/images/v2/services/coloring.jpg',
	width: 1051,
	height: 1400,
};

export const serviceNails: ImageRef = {
	src: '/images/v2/services/nails.jpg',
	width: 1050,
	height: 1400,
};

export const serviceMassage: ImageRef = {
	src: '/images/v2/services/massage.jpg',
	width: 1400,
	height: 933,
};

export const serviceCosmetology: ImageRef = {
	src: '/images/v2/services/cosmetology.jpg',
	width: 640,
	height: 1136,
};

export const serviceBrows: ImageRef = {
	src: '/images/v2/services/brows.jpg',
	width: 789,
	height: 1400,
};

export const editorialHairBw: ImageRef = {
	src: '/images/v2/editorial/hair-bw.jpg',
	width: 1200,
	height: 1800,
};

export const editorialColour: ImageRef = {
	src: '/images/v2/editorial/colour-portrait.jpg',
	width: 1280,
	height: 1600,
};

export const editorialBlowdry: ImageRef = {
	src: '/images/v2/editorial/blowdry.jpg',
	width: 1600,
	height: 1068,
};

export const editorialSalon: ImageRef = {
	src: '/images/v2/editorial/salon-bright.jpg',
	width: 1600,
	height: 1067,
};

export const editorialManicure: ImageRef = {
	src: '/images/v2/editorial/manicure.jpg',
	width: 788,
	height: 1400,
};

export const editorialBrowWork: ImageRef = {
	src: '/images/v2/editorial/brow-work.jpg',
	width: 933,
	height: 1400,
};

export const editorialMassageBw: ImageRef = {
	src: '/images/v2/editorial/massage-bw.jpg',
	width: 1600,
	height: 1035,
};

export const editorialWork: ImageRef = {
	src: '/images/v2/editorial/work.jpg',
	width: 1600,
	height: 1068,
};

export const promoCertificate: ImageRef = {
	src: '/images/v2/promo/certificate.jpg',
	width: 675,
	height: 1200,
};

/** Salon signature mark (public Instagram avatar). */
export const brandLogo: ImageRef = {
	src: '/images/v2/brand/logo.jpg',
	width: 451,
	height: 800,
};

export const contactSalon: ImageRef = {
	src: '/images/v2/contact/salon.jpg',
	width: 720,
	height: 1280,
};

export const contactMirror: ImageRef = {
	src: '/images/v2/contact/mirror.jpg',
	width: 900,
	height: 1600,
};

export const heroImages = {main: heroMain, mood: heroMood, waves: heroWaves, side: heroSide};

export const aboutImages = {
	team: aboutTeam,
	interior: aboutInterior,
	process: aboutProcess,
	portrait: aboutPortrait,
};

export const serviceImages = {
	hair: serviceHair,
	coloring: serviceColoring,
	nails: serviceNails,
	massage: serviceMassage,
	cosmetology: serviceCosmetology,
	brows: serviceBrows,
};

export const editorialImages = {
	hairBw: editorialHairBw,
	colour: editorialColour,
	blowdry: editorialBlowdry,
	salon: editorialSalon,
	manicure: editorialManicure,
	browWork: editorialBrowWork,
	massageBw: editorialMassageBw,
	work: editorialWork,
};
