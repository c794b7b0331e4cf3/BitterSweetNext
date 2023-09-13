<script lang='ts' setup>
	import { ContextMenuGroup, ContextMenuLike } from '@/modules/ContextMenu/ContextMenu.ts'
	import { DropdownOption } from 'naive-ui'

	const props = defineProps<{
		x: number
		y: number
		items: ContextMenuLike[]
	}>()

	const $emits = defineEmits(['destroy'])
	const callbackMap = new Map<string, () => void>()

	const options = computed(() => {
		const convert = (menu: ContextMenuLike): DropdownOption => {
			if (menu instanceof ContextMenuGroup) {
				return {
					label: menu.name,
					key: menu.name,
					children: menu.items.map(convert)
				} satisfies DropdownOption
			}

			callbackMap.set(menu.name, () => {
				menu.callback!()
			})

			return {
				label: menu.name,
				key: menu.name
			} satisfies DropdownOption
		}

		return props.items.map(convert)
	})

	function handleSelect(name: string) {
		if (callbackMap.has(name)) {
			callbackMap.get(name)!()
		}

		$emits('destroy')
	}
</script>

<template>
	<Wrapper>
		<n-dropdown
			:on-clickoutside="() => $emits('destroy')"
			:options='options'
			:show='true'
			:x='x'
			:y='y'
			trigger='manual'
			@select='handleSelect' />
	</Wrapper>
</template>