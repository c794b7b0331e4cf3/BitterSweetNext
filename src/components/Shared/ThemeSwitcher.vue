<script lang="ts" setup>
	import { useAppStore } from '@/core/stores'
	import { Moon, Sun } from '@vicons/tabler'

	const appStore = useAppStore()

	function switchTheme() {
		appStore.theme = appStore.theme === 'dark' ? 'light' : 'dark'
	}
</script>

<template>
	<n-button text @click="switchTheme">
		<template #icon>
			<n-icon :component="appStore.theme === 'dark' ? Sun : Moon" />
		</template>
	</n-button>
</template>