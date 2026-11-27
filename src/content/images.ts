/** Hero and editorial imagery references. */

export interface ImageRef {
	src: string;
	width: number;
	height: number;
}

export const heroImage: ImageRef = {
	src: '/images/works/work-16.jpg',
	width: 1024,
	height: 1024,
};

export const aboutImages: {primary: ImageRef; secondary: ImageRef} = {
	primary: {
		src: '/images/works/work-06.jpg',
		width: 960,
		height: 1280,
	},
	secondary: {
		src: '/images/works/work-09.jpg',
		width: 960,
		height: 1280,
	},
};
