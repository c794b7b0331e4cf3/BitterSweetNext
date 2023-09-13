<script lang="ts" setup>
	import Navigator from '@/modules/Base/Navigator.ts'
	import { toValue } from '@vueuse/core'
	import { toRef } from 'vue'
	import Client from '@/modules/Base/Client.ts'

	const navigator = Client.container.resolve(Navigator)
</script>

<template>
	<n-space vertical>
		<n-space justify="center">
			<template v-for="domain in toValue(navigator.domains)">
				<n-button :href="navigator.generateURL(domain)" tag="a">
					{{ domain }}
				</n-button>
			</template>
		</n-space>

		<n-divider class="!my-0">设置</n-divider>

		<n-form-item :show-feedback="false" label="路径" label-placement="left">
			<n-input v-model:value="toRef(navigator, 'suffix').value" />
		</n-form-item>
	</n-space>
</template>