<script lang="ts" setup>
	import { SettingOutlined } from '@vicons/antd'
	import Client from '@/modules/Base/Client.ts'
	import PluginRegistry from '@/modules/Registry/PluginRegistry.ts'
	import { toRef } from 'vue'
	import Navigate from '@/components/Shared/Navigate.vue'

	const plugins = computed(() => {
		return Client.container.resolve(PluginRegistry).toArray()
	})

	const enabledPluginCount = computed(() => {
		return plugins.value.filter(plugin => plugin.state).length
	})
</script>

<template>
	<n-space>
		<n-card title="插件">
			<template #header-extra>
				<n-el class="text-xl mx-auto">
					<n-space :size="0" justify="end">
						<n-number-animation :to="enabledPluginCount" />
						<n-text>/</n-text>
						<n-number-animation :to="plugins.length" />
					</n-space>
				</n-el>
			</template>

			<n-space vertical>
				<CommonManageActions :registry="plugins" />

				<n-list bordered hoverable>
					<template v-for="plugin in plugins">
						<n-list-item>
							<n-space
								:size="100"
								align="center"
								justify="space-between">
								<n-space :size="0" class="text-[12px]" vertical>
									<n-text
										class="text-xl font-bold cursor-pointer">
										{{ plugin.name }}
									</n-text>

									<n-text :depth="3">{{ plugin.id }}</n-text>
								</n-space>

								<n-space align="center" justify="end">
									<n-switch
										v-model:value="
											toRef(plugin, 'state').value
										" />

									<router-link
										v-slot="{ navigate }"
										:to="{
											name: plugin.menu.generateDataKey(
												'route'
											)
										}">
										<n-button
											secondary
											size="small"
											@click="navigate">
											<template #icon>
												<n-icon
													:component="
														SettingOutlined
													" />
											</template>
										</n-button>
									</router-link>
								</n-space>
							</n-space>
						</n-list-item>
					</template>
				</n-list>
			</n-space>
		</n-card>

		<n-card title="导航">
			<Navigate />
		</n-card>
	</n-space>
</template>