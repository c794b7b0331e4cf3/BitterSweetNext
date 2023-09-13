<script lang="ts" setup>
	defineProps<{
		analysis: string[]
	}>()
</script>

<template>
	<n-list>
		<template v-for="content in analysis">
			<n-list-item>
				<n-text v-html="content" />
			</n-list-item>
		</template>
	</n-list>
</template>
