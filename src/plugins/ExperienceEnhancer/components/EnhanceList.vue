<script lang="ts" setup>
	import Enhance from '@/plugins/ExperienceEnhancer/modules/Enhance/Enhance.ts'
	import { toRef } from 'vue'

	defineProps<{
		enhances: InstanceType<typeof Enhance>[]
	}>()
</script>

<template>
	<n-list bordered hoverable>
		<template v-for="enhance in enhances">
			<n-list-item>
				<n-space vertical>
					<n-space :size="100" align="center" justify="space-between">
						<n-space :size="0" class="text-[12px]" vertical>
							<n-text class="text-xl font-bold cursor-pointer">
								{{ enhance.name }}
							</n-text>

							<n-text :depth="3">{{ enhance.id }}</n-text>
						</n-space>

						<n-switch
							v-model:value="toRef(enhance, 'state').value" />
					</n-space>

					<n-divider class="!my-0">设置</n-divider>

					<Component :is="enhance.renderOption()" />
				</n-space>
			</n-list-item>
		</template>
	</n-list>
</template>