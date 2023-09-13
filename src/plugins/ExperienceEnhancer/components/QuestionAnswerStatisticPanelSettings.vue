<script lang="ts" setup>
	import QuestionAnswerStatisticPanel from '@/plugins/ExperienceEnhancer/include/Enhance/QuestionAnswerStatisticPanel.ts'
	import { toRef } from 'vue'

	defineProps<{
		instance: QuestionAnswerStatisticPanel
	}>()
</script>

<template>
	<n-space vertical>
		<n-space :wrap="false" justify="space-evenly">
			<n-form-item label="X">
				<n-input-number v-model:value="toRef(instance, 'x').value" />
			</n-form-item>

			<n-form-item label="Y">
				<n-input-number v-model:value="toRef(instance, 'y').value" />
			</n-form-item>
		</n-space>

		<n-space justify="center">
			<n-form-item label="锁定移动">
				<n-switch v-model:value="toRef(instance, 'lock').value" />
			</n-form-item>
		</n-space>
	</n-space>
</template>