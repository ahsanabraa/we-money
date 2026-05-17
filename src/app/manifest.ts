import type { MetadataRoute } from 'next'

const manifest = (): MetadataRoute.Manifest => {
	return {
		name: 'We Money',
		short_name: 'We Money',
		start_url: '/',
		id: 'we-money',
		theme_color: '#0066FF',
		background_color: '#FAFAFA',
		display: 'standalone',
		scope: '/',
		categories: ['finance', 'productivity'],
		description: 'We Money - Solusi finansial mudah dan cepat.',
		orientation: 'portrait',
		icons: [
			{
				src: '/icons/we-money-192.jpeg',
				sizes: '192x192',
				type: 'image/jpeg',
				purpose: 'maskable'
			},
			{
				src: '/icons/we-money-512.jpeg',
				sizes: '512x512',
				type: 'image/jpeg'
			}
		],
		screenshots: [
			{
				src: '/images/screenshoot1.png',
				sizes: '1992x1773',
				type: 'image/png'
			},
			{
				src: '/images/screenshoot2.png',
				sizes: '1992x1773',
				type: 'image/png'
			}
		],
		lang: 'id-ID'
	}
}

export default manifest
