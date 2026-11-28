/**
 * Editorial imagery references (v2 art direction).
 *
 * Only images that the page actually renders are exported here so the asset
 * library stays honest: full credits for every file live in
 * `docs/content/image-credits.md`.
 */

export interface ImageRef {
	src: string;
	width: number;
	height: number;
}

/** Salon photography from @reforma_salon. */
export const heroWaves: ImageRef = {
	src: '/images/v2/hero/hero-waves.jpg',
	width: 1351,
	height: 1800,
};

/** Licensed Unsplash atmosphere portrait, used as a small editorial detail. */
export const heroMood: ImageRef = {
	src: '/images/v2/hero/hero-mood.jpg',
	width: 1067,
	height: 1600,
};

/** The Reforma team in front of the salon (Instagram, March 2026). */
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

/** Licensed Unsplash atmosphere photo for the massage category card. */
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

/** Licensed Unsplash atmosphere photo used by the editorial interlude. */
export const editorialHairBw: ImageRef = {
	src: '/images/v2/editorial/hair-bw.jpg',
	width: 1200,
	height: 1800,
};

/** Salon signature mark (public Instagram avatar). */
export const brandLogo: ImageRef = {
	src: '/images/v2/brand/logo.jpg',
	width: 451,
	height: 800,
};

export const contactMirror: ImageRef = {
	src: '/images/v2/contact/mirror.jpg',
	width: 900,
	height: 1600,
};

export const heroImages = {waves: heroWaves, mood: heroMood};
export const aboutImages = {team: aboutTeam, interior: aboutInterior, process: aboutProcess};
export const serviceImages = {
	hair: serviceHair,
	coloring: serviceColoring,
	nails: serviceNails,
	massage: serviceMassage,
	cosmetology: serviceCosmetology,
	brows: serviceBrows,
};
export const editorialImages = {hairBw: editorialHairBw};
