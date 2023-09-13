<script lang="ts" setup>
	import AddExamTimeCountdown from '@/plugins/ExperienceEnhancer/include/Enhance/AddExamTimeCountdown.ts'
	import ExamTimeCountdown from '@/plugins/ExperienceEnhancer/components/ExamTimeCountdown.vue'
	import { addHours } from 'date-fns'
	import { toRef } from 'vue'
	import { toValue } from '@vueuse/core'

	defineProps<{
		instance: AddExamTimeCountdown
	}>()

	const now = new Date()
</script>

<template>
	<n-space vertical>
		<n-space :wrap="false" justify="center">
			<n-form-item label="开考前倒计时格式">
				<n-input
					v-model:value="toRef(instance, 'format_before').value" />
			</n-form-item>

			<n-form-item label="开考后倒计时格式">
				<n-input
					v-model:value="toRef(instance, 'format_after').value" />
			</n-form-item>
		</n-space>

		<n-divider class="!my-0">占位符</n-divider>

		<n-space justify="center">
			<n-text>
				$h: 总小时<br />
				$m: 总分钟<br />
				$s: 总秒<br />
				$ms: 总毫秒<br />
			</n-text>

			<n-text>
				$h24: 小时<br />
				$m60: 分钟<br />
				$s60: 秒<br />
				$ms1000: 毫秒<br />
			</n-text>

			<n-text>
				$0h24: 小时 (补零)<br />
				$0m60: 分钟 (补零)<br />
				$0s60: 秒 (补零)<br />
				$0ms1000: 毫秒 (补零)<br />
			</n-text>
		</n-space>

		<n-divider class="!my-0">预览</n-divider>

		<n-space justify="center">
			<n-text>开考前一小时</n-text>

			<ExamTimeCountdown
				:finish_time="addHours(now, 2)"
				:format_after="toValue(instance.format_after)"
				:format_before="toValue(instance.format_before)"
				:start_time="addHours(now, 1)" />
		</n-space>

		<n-space justify="center">
			<n-text>距离开考结束还有一小时</n-text>

			<ExamTimeCountdown
				:finish_time="addHours(now, 1)"
				:format_after="toValue(instance.format_after)"
				:format_before="toValue(instance.format_before)"
				:start_time="now" />
		</n-space>
	</n-space>
</template>