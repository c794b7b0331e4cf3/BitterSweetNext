<script lang="ts" setup>
	defineProps<{
		analysis: string[]
	}>()

	const $emits = defineEmits(['close'])
</script>

<template>
	<Wrapper>
		<n-card
			closable
			size="small"
			title="解析"
			@close="() => $emits('close')">
			<n-space justify="center" vertical>
				<template v-for="content in analysis">
					<n-text v-html="content" />
					<n-divider class="!my-0" />
				</template>
			</n-space>
		</n-card>
	</Wrapper>
</template>
