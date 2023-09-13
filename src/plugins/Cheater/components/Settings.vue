<script lang="ts" setup>
	import CommonManageActions from '@/components/Shared/CommonManageActions.vue'
	import EnhanceList from '@/plugins/ExperienceEnhancer/components/EnhanceList.vue'
	import Cheater from '@/plugins/Cheater'
	import Client from '@/modules/Base/Client.ts'
	import EnhanceRegistry from '@/plugins/ExperienceEnhancer/modules/Registry/EnhanceRegistry.ts'
	import { toRef } from 'vue'
	import ScreenCenter from '@/components/Shared/ScreenCenter.vue'

	const props = defineProps<{
		instance: Cheater
	}>()

	const enhances = computed(() => {
		return Client.container
			.resolve(EnhanceRegistry)
			.toArray()
			.filter(enhance => {
				return enhance.id.startsWith(
					props.instance.generateDataKey('enhance')
				)
			})
	})
</script>

<template>
	<ScreenCenter vertical>
		<n-space class="[&>*>*]:h-full" justify="space-evenly">
			<n-card title="增强">
				<n-space vertical>
					<CommonManageActions :registry="enhances" />
					<EnhanceList :enhances="enhances" />
				</n-space>
			</n-card>

			<n-card title="设置">
				<n-form-item label="静默处理">
					<n-space justify="center">
						<n-switch
							v-model:value="toRef(instance, 'silent').value" />

						<n-text type="warning">
							启用后，过程将会被隐藏，届时您将无法查看进度
						</n-text>
					</n-space>
				</n-form-item>
			</n-card>
		</n-space>
	</ScreenCenter>
</template>