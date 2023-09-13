<script lang="ts" setup>
	import AutoLearnLauncher from '@/plugins/Cheater/components/AutoLearnLauncher.vue'
	import Client from '@/modules/Base/Client.ts'
	import LoadAutoLearnerData from '@/plugins/Cheater/include/BackgroundMessage/LoadAutoLearnerData.ts'
	import AutoLearnPort from '@/plugins/Cheater/include/BackgroundPort/AutoLearn.ts'
	import Log from '@/plugins/Cheater/include/BackgroundPortMessage/AutoLearn/Log.ts'
	import BackgroundPortMessage from '@/modules/Background/BackgroundPortMessage.ts'
	import RequireSelect from '@/plugins/Cheater/include/BackgroundPortMessage/AutoLearn/RequireSelect.ts'
	import { createReusableTemplate } from '@vueuse/core'
	import SelectProduct from '@/plugins/Cheater/include/BackgroundMessage/SelectProduct.ts'
	import Api from '@/modules/Helper/Api.ts'
	import FinishAnswer from '@/plugins/Cheater/include/BackgroundPortMessage/AutoLearn/FinishAnswer.ts'
	import { DialogReactive } from 'naive-ui'
	import AutoLearnSource from '@/plugins/Cheater/modules/AutoLearn/AutoLearnSource.ts'
	import AutoLearnSourceOrder from '@/plugins/Cheater/modules/AutoLearn/AutoLearnSourceOrder.ts'
	import AutoLearnTarget from '@/plugins/Cheater/modules/AutoLearn/AutoLearnTarget.ts'
	import { Account } from '@/plugins/AccountSwitcher/types'
	import StopAutoLearn from '@/plugins/Cheater/include/BackgroundMessage/StopAutoLearn.ts'

	const learner = ref<{
		attempts: number
		loginFailedCount: number
		source: InstanceType<typeof AutoLearnSource>
		order: InstanceType<typeof AutoLearnSourceOrder>
		target: InstanceType<typeof AutoLearnTarget>
		account: Account
	}>()

	const logs = ref<string[]>([])
	const port = Client.container.resolve(AutoLearnPort).connect()

	const selectDialog = ref<DialogReactive>()
	const [SelectTemplate, Select] = createReusableTemplate<{
		items: Record<string, number>
		submit: (id: number) => void
	}>()

	port.onMessage.addListener(
		(message: InstanceType<typeof BackgroundPortMessage>) => {
			const check = <T extends BackgroundPortMessage>(
				_: typeof message,
				item: new () => T
			): _ is T => {
				return message.id === Client.container.resolve(item).id
			}

			if (check(message, Log)) {
				logs.value.push(message.data.message)
			}

			if (check(message, RequireSelect)) {
				if (selectDialog.value !== undefined) {
					return
				}

				Api.use(({ $dialog }) => {
					selectDialog.value = $dialog.create({
						title: '选择产品',
						showIcon: false,
						class: '!w-1/2',
						content: () =>
							h(Select, {
								items: message.data.items,
								submit: (id: number) => {
									Client.container
										.resolve(SelectProduct)
										.send({
											id
										})

									selectDialog.value?.destroy()
								}
							}),
						onAfterLeave: () => {
							selectDialog.value = undefined
						}
					})
				})
			}

			if (check(message, FinishAnswer)) {
				logs.value = []
				refreshLearner()
			}
		}
	)

	function refreshLearner() {
		Client.container
			.resolve(LoadAutoLearnerData)
			.send()
			.then(data => {
				learner.value = data
			})
	}

	nextTick(() => {
		refreshLearner()
	})

	const stopping = ref(false)

	function stop() {
		Client.container.resolve(StopAutoLearn).send()
		stopping.value = true
	}
</script>

<template>
	<ScreenCenter vertical>
		<n-card v-if="!learner" title="启动设置">
			<AutoLearnLauncher @submit="refreshLearner" />
		</n-card>

		<n-el v-else>
			<n-space vertical>
				<n-result description="运行中" size="small" status="success" />

				<n-card title="自动刷题">
					<n-log :lines="logs" />
				</n-card>

				<n-space justify="center">
					<n-text> 尝试次数: {{ learner.attempts }}</n-text>

					<n-text>
						登录失败次数: {{ learner.loginFailedCount }}
					</n-text>
				</n-space>

				<n-space justify="center">
					<n-text>来源: {{ learner.source.name }}</n-text>
					<n-text>顺序: {{ learner.order.name }}</n-text>

					<n-text>
						目标: {{ learner.target.name }}
						<template v-if="learner.target.needValue">
							>= {{ learner.target.value }}
						</template>
					</n-text>
				</n-space>

				<n-space justify="center">
					<n-text>
						{{ learner.account.name }}
					</n-text>

					<n-text>
						{{ learner.account.password }}
					</n-text>
				</n-space>

				<n-space justify="center">
					<n-button :disabled="stopping" type="error" @click="stop">
						停止
					</n-button>
				</n-space>
			</n-space>
		</n-el>
	</ScreenCenter>

	<SelectTemplate v-slot="{ items, submit }">
		<n-list bordered hoverable>
			<template v-for="[name, id] in Object.entries(items)">
				<n-list-item>
					<n-space justify="space-between">
						<n-text>{{ name }}</n-text>
						<n-button @click="submit(id)">选择</n-button>
					</n-space>
				</n-list-item>
			</template>
		</n-list>
	</SelectTemplate>
</template>