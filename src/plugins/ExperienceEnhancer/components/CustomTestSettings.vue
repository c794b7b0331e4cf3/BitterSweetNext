<script lang="ts" setup>
	import CustomTest from '@/plugins/ExperienceEnhancer/include/Enhance/CustomTest.ts'
	import { toRef } from 'vue'

	defineProps<{
		instance: CustomTest
	}>()
</script>

<template>
	<n-space vertical>
		<n-space justify="space-evenly">
			<n-form-item label="ctrl" label-placement="left">
				<n-switch v-model:value="toRef(instance, 'ctrlKey').value" />
			</n-form-item>

			<n-form-item label="shift" label-placement="left">
				<n-switch v-model:value="toRef(instance, 'shiftKey').value" />
			</n-form-item>

			<n-form-item label="alt" label-placement="left">
				<n-switch v-model:value="toRef(instance, 'altKey').value" />
			</n-form-item>

			<n-form-item label="meta" label-placement="left">
				<n-switch v-model:value="toRef(instance, 'metaKey').value" />
			</n-form-item>
		</n-space>

		<n-text :depth="3">
			只有所有条件都满足才会打开, 例如启用 ctrl 和 shift 后您必须同时按下
			ctrl 和 shift 点击才能打开
		</n-text>
	</n-space>
</template>