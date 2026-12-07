/**
 * Editorial imagery references (v2/v3 art direction).
 *
 * Combines real Reforma salon photography (team, portfolio works, Instagram
 * feed, stylist works) with curated studio and stock editorial photography
 * stored locally under `public/images/v2/studio/`. Full credits live in
 * `docs/content/image-credits.md`.
 */

export interface ImageRef {
	src: string;
	width: number;
	height: number;
}

/* Studio & curated stock editorial photography --------------------------- */

export const studioHeroPortrait: ImageRef = {
	src: '/images/v2/studio/hero-portrait.jpg',
	width: 960,
	height: 1280,
};

export const studioSalonInterior: ImageRef = {
	src: '/images/v2/studio/salon-interior.jpg',
	width: 960,
	height: 1200,
};

export const studioServiceHair: ImageRef = {
	src: '/images/v2/studio/service-hair.jpg',
	width: 1200,
	height: 900,
};

export const studioServiceColoring: ImageRef = {
	src: '/images/v2/studio/service-coloring.jpg',
	width: 1200,
	height: 900,
};

export const studioServiceNails: ImageRef = {
	src: '/images/v2/studio/service-nails.jpg',
	width: 1200,
	height: 900,
};

export const studioServiceMassage: ImageRef = {
	src: '/images/v2/studio/service-massage.jpg',
	width: 1200,
	height: 900,
};

export const studioServiceCosmetology: ImageRef = {
	src: '/images/v2/studio/service-cosmetology.jpg',
	width: 1200,
	height: 900,
};

export const studioServiceBrows: ImageRef = {
	src: '/images/v2/studio/service-brows.jpg',
	width: 1200,
	height: 900,
};

export const studioSpecialistEndospheres: ImageRef = {
	src: '/images/v2/studio/specialist-endospheres.jpg',
	width: 900,
	height: 1200,
};

export const studioSpecialistMassage: ImageRef = {
	src: '/images/v2/studio/specialist-massage.jpg',
	width: 900,
	height: 1200,
};

export const studioPromoTransfer: ImageRef = {
	src: '/images/v2/studio/promo-transfer.jpg',
	width: 1200,
	height: 900,
};

export const studioPromoCertificate: ImageRef = {
	src: '/images/v2/studio/promo-certificate.jpg',
	width: 1200,
	height: 900,
};

/* Real salon & existing editorial photography ---------------------------- */

/** Salon photography from @reforma_salon. */
export const heroWaves: ImageRef = studioHeroPortrait;

/** Licensed Unsplash atmosphere portrait, kept as a catalogued reference. */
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

export const aboutInterior: ImageRef = studioSalonInterior;

export const aboutProcess: ImageRef = {
	src: '/images/v2/about/process.jpg',
	width: 720,
	height: 972,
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

export const contactMirror: ImageRef = studioSalonInterior;

export const heroImages = {waves: heroWaves, mood: heroMood};
export const aboutImages = {team: aboutTeam, interior: aboutInterior, process: aboutProcess};
export const serviceImages = {
	hair: studioServiceHair,
	coloring: studioServiceColoring,
	nails: studioServiceNails,
	massage: studioServiceMassage,
	cosmetology: studioServiceCosmetology,
	brows: studioServiceBrows,
};
export const specialistAtmosphere = {
	endospheres: studioSpecialistEndospheres,
	massage: studioSpecialistMassage,
};
export const editorialImages = {hairBw: editorialHairBw};
