<script lang="ts" setup>
	import {
		differenceInHours,
		differenceInMilliseconds,
		differenceInMinutes,
		differenceInSeconds,
		isFuture
	} from 'date-fns'
	import { useRafFn } from '@vueuse/core'

	const props = defineProps<{
		format_before: string
		format_after: string
		start_time: Date
		finish_time: Date
	}>()

	const result = ref<string>('加载中')

	useRafFn(() => {
		const now = new Date()

		const started = !isFuture(props.start_time)
		const time = started ? props.finish_time : props.start_time

		const totalHours = differenceInHours(time, now)
		const totalMinutes = differenceInMinutes(time, now)
		const totalSeconds = differenceInSeconds(time, now)
		const totalMillSeconds = differenceInMilliseconds(time, now)

		const addZero = (value: number) => {
			if (value.toString().length < 2) {
				return `0${value}`
			}

			return value
		}

		result.value = Object.entries({
			$0h24: addZero(totalHours % 24),
			$0m60: addZero(totalMinutes % 60),
			$0s60: addZero(totalSeconds % 60),
			$0ms1000: addZero(totalMillSeconds % 1000),
			$h24: totalHours % 24,
			$m60: totalMinutes % 60,
			$s60: totalSeconds % 60,
			$ms1000: totalMillSeconds % 1000,
			$ms: totalMillSeconds,
			$h: totalHours,
			$m: totalMinutes,
			$s: totalSeconds
		}).reduce(
			(result, [placeholder, value]) => {
				return result.replace(placeholder, value.toString())
			},
			started ? props.format_after : props.format_before
		)
	})
</script>

<template>
	<n-text type="info">{{ result }}</n-text>
</template>