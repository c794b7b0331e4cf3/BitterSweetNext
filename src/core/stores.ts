import { defineStore } from 'pinia'
import Storage from '@/modules/Base/Storage.ts'
import { useOsTheme } from 'naive-ui'

export const useAppStore = defineStore('app', {
	state: () => ({
		theme: Storage.sync.ref('theme', toValue(useOsTheme()))
	})
})
