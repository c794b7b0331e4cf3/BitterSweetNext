<script lang="ts" setup>
	import { GithubOutlined, HeartOutlined } from '@vicons/antd'
	import { NIcon } from 'naive-ui'
	import Client from '@/modules/Base/Client.ts'
	import SharedString from '@/modules/Base/SharedString.ts'
	import OptionMenuRegistry from '@/plugins/Bundle/modules/Registry/OptionMenuRegistry.ts'
	import { useRoute } from 'vue-router'

	const active = ref<string>()

	function updateActive() {
		active.value = useRoute().name?.toString() ?? ''
	}

	const menus = computed(() => {
		return Client.container
			.resolve(OptionMenuRegistry)
			.toArray()
			.map(menu => {
				return menu.option
			})
	})

	Client.router.afterEach(updateActive)
	nextTick(updateActive)
</script>

<template>
	<n-layout has-sider>
		<n-layout-sider class="relative">
			<n-space vertical>
				<n-el class="text-center mt-5">
					<n-text class="text-2xl font-bold"
						>{{ Client.env.VITE_APP_NAME }}
					</n-text>
				</n-el>

				<n-menu
					v-model:value="active"
					:options="menus"
					mode="vertical" />
			</n-space>

			<n-el class="absolute left-0 bottom-0 w-full my-5">
				<n-space size="small" vertical>
					<n-space justify="center">
						<ThemeSwitcher />

						<n-button
							:href="`${SharedString.AFDIAN_PREFIX}/@WOSHIZHAZHA120`"
							tag="a"
							text>
							<template #icon>
								<n-icon :component="HeartOutlined" />
							</template>
						</n-button>

						<n-button
							:href="`${SharedString.GITHUB_PREFIX}/${Client.env.VITE_APP_AUTHOR}/${Client.env.VITE_APP_NAME}`"
							tag="a"
							text>
							<template #icon>
								<n-icon :component="GithubOutlined" />
							</template>
						</n-button>
					</n-space>

					<n-space :size="0" justify="center">
						<n-button
							:href="`${SharedString.GITHUB_PREFIX}/${Client.env.VITE_APP_AUTHOR}`"
							tag="a"
							text>
							<n-text :depth="3" class="text-sm"
								>{{ Client.env.VITE_APP_AUTHOR }}
							</n-text>
						</n-button>

						<n-divider vertical />
						<n-text :depth="3" class="text-sm"
							>v{{ Client.env.VITE_APP_VERSION }}
						</n-text>
					</n-space>
				</n-space>
			</n-el>
		</n-layout-sider>

		<n-layout>
			<n-layout-content class="p-5">
				<router-view />
			</n-layout-content>

			<n-layout-footer class="p-2" position="absolute">
				<n-text>&copy; 2023 - {{ new Date().getFullYear() }}</n-text>
			</n-layout-footer>
		</n-layout>
	</n-layout>
</template>
