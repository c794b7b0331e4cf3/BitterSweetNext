<script lang="ts" setup>
	import ExperienceEnhancer from '@/plugins/ExperienceEnhancer'
	import CommonManageActions from '@/components/Shared/CommonManageActions.vue'
	import EnhanceList from '@/plugins/ExperienceEnhancer/components/EnhanceList.vue'
	import Client from '@/modules/Base/Client.ts'
	import EnhanceRegistry from '@/plugins/ExperienceEnhancer/modules/Registry/EnhanceRegistry.ts'
	import ScreenCenter from '@/components/Shared/ScreenCenter.vue'

	defineProps<{
		instance: ExperienceEnhancer
	}>()

	const enhances = computed(() => {
		return Client.container.resolve(EnhanceRegistry).toArray()
	})
</script>

<template>
	<ScreenCenter>
		<n-card class="my-10" title="增强">
			<n-space vertical>
				<CommonManageActions :registry="enhances" />
				<EnhanceList :enhances="enhances" />
			</n-space>
		</n-card>
	</ScreenCenter>
</template>