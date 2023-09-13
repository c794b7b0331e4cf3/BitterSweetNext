<script lang="ts" setup>
	import { useAppStore } from '@/core/stores'
	import { darkTheme, dateZhCN, lightTheme, zhCN } from 'naive-ui'
	import Error from '@/modules/Helper/Error.ts'

	const appStore = useAppStore()
	const theme = computed(() => {
		if (appStore.theme === 'dark') {
			return darkTheme
		}

		return lightTheme
	})

	onErrorCaptured(e => {
		Error.handle(e)
	})
</script>

<template>
	<n-config-provider :date-locale="dateZhCN" :locale="zhCN" :theme="theme">
		<n-message-provider>
			<n-notification-provider>
				<n-dialog-provider>
					<n-loading-bar-provider>
						<slot />
						<ApiInjector />
					</n-loading-bar-provider>
				</n-dialog-provider>
			</n-notification-provider>
		</n-message-provider>
	</n-config-provider>
</template>

<style lang="scss">
	html,
	body,
	#app,
	.n-config-provider,
	.n-layout {
		@apply font-sans text-[12px] h-full;
	}
</style>