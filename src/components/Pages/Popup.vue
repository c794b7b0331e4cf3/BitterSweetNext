<script lang="ts" setup>
	import Client from '@/modules/Base/Client.ts'
	import PopupFunctionRegistry from '@/plugins/Bundle/modules/Registry/PopupFunctionRegistry.ts'
	import PopupMenuRegistry from '@/plugins/Bundle/modules/Registry/PopupMenuRegistry.ts'
	import { useRoute } from 'vue-router'

	const active = ref<string>()

	function updateActive() {
		active.value = useRoute().name?.toString() ?? ''
	}

	const menus = computed(() => {
		return Client.container
			.resolve(PopupMenuRegistry)
			.toArray()
			.map(menu => {
				return menu.option
			})
	})

	Client.router.afterEach(updateActive)
	nextTick(updateActive)

	const functions = computed(() => {
		return Client.container.resolve(PopupFunctionRegistry).toArray()
	})
</script>

<template>
	<n-layout class="min-w-[800px] min-h-[600px]">
		<n-layout-header class="p-3 z-10" position="absolute">
			<n-space :wrap-item="false" align="center" justify="space-between">
				<n-text class="text-2xl font-bold">
					{{ Client.env.VITE_APP_NAME }}
				</n-text>

				<n-menu
					v-model:value="active"
					:options="menus"
					mode="horizontal" />

				<n-space :wrap-item="false" align="center" justify="end">
					<template v-for="item in functions">
						<n-popover animated>
							<template #trigger>
								<Component
									:is="item.render()"
									class="cursor-pointer" />
							</template>

							<n-space :size="0" class="text-[12px]" vertical>
								<n-text
									class="text-xl font-bold cursor-pointer">
									{{ item.name }}
								</n-text>

								<n-text :depth="3">{{ item.id }}</n-text>
							</n-space>
						</n-popover>
					</template>
				</n-space>
			</n-space>
		</n-layout-header>

		<n-layout-content class="p-5">
			<router-view />
		</n-layout-content>
	</n-layout>
</template>
