<script lang="ts" setup>
	import AutoVerifyApi from '@/plugins/AccountSwitcher/include/CaptchaResolver/AutoVerifyApi.ts'
	import { toRef } from 'vue'

	defineProps<{
		instance: AutoVerifyApi
	}>()
</script>

<template>
	<n-space justify="center">
		<n-form-item label="基本 URL">
			<n-input v-model:value="toRef(instance, 'domain').value" />
		</n-form-item>
	</n-space>
</template>