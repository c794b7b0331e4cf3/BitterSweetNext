<script lang="ts" setup>
	import Central from '@/components/Shared/ScreenCenter.vue'
</script>

<template>
	<Central>
		<n-empty v-bind="$attrs">
			<slot />
		</n-empty>
	</Central>
</template>