<script lang="ts" setup>
	import Plugin from '@/modules/Plugin/Plugin.ts'
	import { toValue } from '@vueuse/core'
	import { toRef } from 'vue'

	defineProps<{
		instance: InstanceType<typeof Plugin>
	}>()
</script>

<template>
	<n-layout>
		<n-layout-header class="p-5">
			<n-space align="center" justify="space-between">
				<n-space :size="0" class="text-[12px]" vertical>
					<n-text class="text-xl font-bold cursor-pointer">
						{{ instance.name }}
					</n-text>

					<n-text :depth="3">{{ instance.id }}</n-text>
				</n-space>

				<n-switch v-model:value="toRef(instance, 'state').value" />
			</n-space>
		</n-layout-header>

		<n-layout-content>
			<ScreenCenter v-if="!toValue(instance.state)">
				<n-empty description="插件已禁用" />
			</ScreenCenter>

			<Component :is="instance.renderOption()" v-else />
		</n-layout-content>
	</n-layout>
</template>