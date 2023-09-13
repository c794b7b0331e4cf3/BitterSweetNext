<script lang="ts" setup>
	import Client from '@/modules/Base/Client.ts'
	import Bundle from '@/plugins/Bundle'

	const instance = Client.container.resolve(Bundle)
</script>

<template>
	<n-space justify="end">
		<n-button @click="instance.state.value = true">重新启用</n-button>
	</n-space>
</template>