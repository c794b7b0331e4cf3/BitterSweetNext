<script lang="ts" setup>
	import { Ref } from 'vue'
	import Loader from '@/modules/Base/Loader.ts'

	interface T1 {
		state: Ref<boolean>
	}

	interface T2 extends T1 {
		depends_on: (new () => T2)[]
	}

	type T = T1 | T2

	const props = defineProps<{
		registry: T[]
	}>()

	function checkHasDepends(items: T[]): items is T2[] {
		return items.every(item => {
			return item.hasOwnProperty('depends_on')
		})
	}

	const items = computed(() => {
		if (checkHasDepends(props.registry)) {
			const sorted = new Loader(props.registry).resolve()
			return Array.from(sorted).reverse()
		}

		return props.registry
	})

	const enabledItems = computed(() => {
		return items.value.filter(item => {
			return toValue(item.state)
		})
	})

	const disabledItems = computed(() => {
		return items.value.filter(item => {
			return !toValue(item.state)
		})
	})

	function setAllItemState(newState: boolean) {
		nextTick(() => {
			items.value.forEach(item => {
				toRef(item, 'state').value = newState
			})
		})
	}
</script>

<template>
	<n-space justify="center">
		<n-button
			:disabled="disabledItems.length <= 0"
			size="small"
			type="success"
			@click="setAllItemState(true)">
			全部启用
		</n-button>

		<n-button
			:disabled="enabledItems.length <= 0"
			size="small"
			type="error"
			@click="setAllItemState(false)">
			全部禁用
		</n-button>
	</n-space>
</template>