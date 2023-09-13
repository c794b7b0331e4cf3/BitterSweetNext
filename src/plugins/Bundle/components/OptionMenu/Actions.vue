<script lang="ts" setup>
	import { MenuOption } from 'naive-ui'
	import Client from '@/modules/Base/Client.ts'
	import ActionRegistry from '@/plugins/Bundle/modules/Registry/ActionRegistry.ts'
	import { groupBy } from 'remeda'
	import { toRef } from 'vue'
	import ScreenCenter from '@/components/Shared/ScreenCenter.vue'

	const active = ref<string>('')

	const actions = computed(() => {
		return groupBy(
			Client.container.resolve(ActionRegistry).toArray(),
			action => action.group.name
		)
	})

	const menus = computed(() => {
		return Object.keys(actions.value).map(group => {
			return <MenuOption>{
				label: group,
				key: group
			}
		})
	})
</script>

<template>
	<n-layout>
		<n-layout-header>
			<n-menu
				v-model:value="active"
				:options="menus"
				inverted
				mode="horizontal" />
		</n-layout-header>

		<n-layout-content>
			<ScreenCenter>
				<n-list bordered class="text-[12px]" hoverable>
					<n-list-item v-for="action in actions[active]">
						<n-space justify="space-between">
							<n-space :size="0" vertical>
								<n-button
									class="font-bold"
									text
									@click="action.callback()">
									{{ action.name }}
								</n-button>

								<n-text :depth="3">
									{{ action.id }}
								</n-text>
							</n-space>

							<n-input
								v-model:value="toRef(action, 'key').value" />
						</n-space>
					</n-list-item>
				</n-list>
			</ScreenCenter>
		</n-layout-content>
	</n-layout>
</template>