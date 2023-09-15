<script lang="ts" setup>
	import { createReusableTemplate, toValue } from '@vueuse/core'
	import { ref, toRef } from 'vue'
	import QuestionAnswerStatisticPanel from '@/plugins/ExperienceEnhancer/include/Enhance/QuestionAnswerStatisticPanel.ts'
	import { LockOutlined, UnlockOutlined } from '@vicons/antd'
	import QuestionAnswerStatistic from '@/modules/App/QuestionAnswerStatistic.ts'
	import { QuestionAnswerStatisticResult } from '@/types/modules/QuestionAnswerStatistic'
	import { Function } from 'ts-toolbelt'
	import Client from '@/modules/Base/Client.ts'

	defineProps<{
		instance: QuestionAnswerStatisticPanel
	}>()

	const [StatisticTemplate, Statistic] = createReusableTemplate<{
		item: Function.Return<typeof createStatistic>
	}>()

	function createStatistic(
		getter: () => Promise<QuestionAnswerStatisticResult>
	) {
		const data = {
			cache: ref<QuestionAnswerStatisticResult>([0, 0, 100]),
			loading: ref(false),
			loaded: ref(false),
			load: async () => {
				data.loading.value = true
				data.cache.value = await getter()
				data.loading.value = false
				data.loaded.value = true
			}
		}

		return data
	}

	const today = createStatistic(async () => {
		return await Client.container
			.resolve(QuestionAnswerStatistic)
			.loadToday()
	})

	const total = createStatistic(async () => {
		return await Client.container
			.resolve(QuestionAnswerStatistic)
			.loadTotal()
	})
</script>

<template>
	<n-card class="relative w-96">
		<n-text
			:depth="3"
			class="absolute top-[10px] left-[10px] font-bold text-sm pointer-events-none">
			答题统计
		</n-text>

		<n-button
			:type="toValue(instance.lock) ? 'error' : 'success'"
			class="absolute top-[10px] right-[10px]"
			size="tiny"
			text
			@click="toRef(instance, 'lock').value = !toValue(instance.lock)">
			<template #icon>
				<n-icon
					:component="
						toValue(instance.lock) ? LockOutlined : UnlockOutlined
					" />
			</template>
		</n-button>

		<StatisticTemplate v-slot="{ item }">
			<n-el v-if="!toValue(item.loaded)" class="mx-auto text-center">
				<n-button
					:disabled="toValue(item.loading)"
					:loading="toValue(item.loading)"
					@click="item.load">
					加载
				</n-button>
			</n-el>

			<n-space v-else vertical>
				<n-space justify="space-evenly">
					<n-statistic class="text-center" label="累计答题">
						<n-number-animation :to="toValue(item.cache)[0]" />
					</n-statistic>

					<n-statistic class="text-center" label="实际答题">
						<n-number-animation :to="toValue(item.cache)[1]" />
					</n-statistic>

					<n-statistic class="text-center" label="正确率">
						<n-number-animation :to="toValue(item.cache)[2]" />
						<n-text>%</n-text>
					</n-statistic>
				</n-space>

				<n-space justify="center">
					<n-button
						:disabled="toValue(item.loading)"
						:loading="toValue(item.loading)"
						@click="item.load">
						刷新
					</n-button>
				</n-space>
			</n-space>
		</StatisticTemplate>

		<n-tabs animated justify-content="space-evenly" type="line">
			<n-tab-pane name="今日">
				<Statistic :item="today" />
			</n-tab-pane>

			<n-tab-pane name="所有">
				<Statistic :item="total" />
			</n-tab-pane>
		</n-tabs>
	</n-card>
</template>
