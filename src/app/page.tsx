'use client'

import styles from './page.module.css'
import PwaInstallButton from '@/components/ButtonPwaInstall/ButtonPwaInstall'

import type { FC } from 'react'

const Page: FC = () => {
	return (
		<div className={styles.container}>
			<div className={styles.spinner} />
			<PwaInstallButton />
		</div>
	)
}

export default Page
