import { Rubik } from 'next/font/google'

import { SerwistProvider } from './serwist'

import '@/styles/global.css'

import type { PropsExtendChildren } from '@/types/common'
import type { Metadata, Viewport } from 'next'
import type { FC } from 'react'

const nextFont = Rubik({
	style: ['normal', 'italic'],
	weight: ['300', '400', '500', '600', '700', '800', '900'],
	subsets: ['latin'],
	display: 'swap',
	variable: '--font-family',
	adjustFontFallback: false
})

export const metadata: Metadata = {
	applicationName: 'We Money',
	title: 'We Money',
	description: 'Solusi finansial mudah dan cepat.',
	appleWebApp: {
		capable: true,
		statusBarStyle: 'default',
		title: 'We Money'
	},
	formatDetection: {
		telephone: false
	},
	robots: {
		index: false,
		follow: false,
		googleBot: {
			index: false,
			follow: false
		}
	}
}

export const viewport: Viewport = {
	themeColor: '#0066FF',
	width: 'device-width',
	initialScale: 1,
	maximumScale: 1,
	userScalable: false,
	viewportFit: 'cover'
}

const RootLayout: FC<PropsExtendChildren> = ({ children }) => {
	return (
		<html lang="en">
			<body className={`${nextFont.variable}`}>
				<SerwistProvider swUrl="/serwist/sw.js">{children}</SerwistProvider>
			</body>
		</html>
	)
}

export default RootLayout
