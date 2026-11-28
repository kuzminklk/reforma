import type {MetadataRoute} from 'next';

export default function manifest(): MetadataRoute.Manifest {
	return {
		name: 'Reforma — beauty salon',
		short_name: 'Reforma',
		description: 'Beauty salon Reforma in Volkovysk, Belarus.',
		start_url: '/ru',
		display: 'standalone',
		background_color: '#faf4ec',
		theme_color: '#faf4ec',
		icons: [
			{src: '/icon.svg', sizes: 'any', type: 'image/svg+xml'},
			{src: '/icon-512.png', sizes: '512x512', type: 'image/png'},
		],
	};
}
