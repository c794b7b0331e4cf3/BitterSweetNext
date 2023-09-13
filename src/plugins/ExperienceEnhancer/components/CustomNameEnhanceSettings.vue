<script lang="ts" setup>
	import CustomName from '@/plugins/ExperienceEnhancer/include/Enhance/CustomName.ts'
	import { toRef } from 'vue'

	defineProps<{
		instance: CustomName
	}>()
</script>

<template>
	<n-form-item label="内容">
		<n-input v-model:value="toRef(instance, 'content').value" />
	</n-form-item>
</template>