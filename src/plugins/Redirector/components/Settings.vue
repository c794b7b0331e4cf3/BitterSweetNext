<script lang="ts" setup>
	import Redirector from '@/plugins/Redirector'
	import ScreenCenter from '@/components/Shared/ScreenCenter.vue'
	import { toRef } from 'vue'
	import Client from '@/modules/Base/Client.ts'
	import { SelectOption } from 'naive-ui'

	defineProps<{
		instance: Redirector
	}>()

	const domains = Client.kgc_domains.map(domain => {
		return {
			label: domain,
			value: domain
		} satisfies SelectOption
	})
</script>

<template>
	<ScreenCenter>
		<n-card title="设置">
			<n-form-item label="目的地">
				<n-select
					v-model:value="toRef(instance, 'target').value"
					:options="domains"
					class="w-96" />
			</n-form-item>
		</n-card>
	</ScreenCenter>
</template>