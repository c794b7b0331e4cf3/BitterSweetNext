<script lang="ts" setup>
	import { DataTableColumn, NEl, NImage, NText } from 'naive-ui'
	import { isEmpty } from 'remeda'
	import { Question } from '@/types/models'
	import Client from '@/modules/Base/Client.ts'
	import QueryAllQuestions from '@/plugins/Cheater/include/BackgroundMessage/QueryAllQuestions.ts'
	import Url from '@/modules/Helper/Url.ts'
	import ApplicationException from '@/exceptions/ApplicationException.ts'

	const search = ref<string>()
	const result = ref<Partial<Question>[]>([])

	Client.container
		.get(QueryAllQuestions)
		.send()
		.then(data => {
			result.value = data
		})

	const filtered = computed(() => {
		if (search.value === undefined) {
			return result.value
		}

		return result.value.filter(question => {
			if (question.options === undefined) {
				return question
			}

			return Object.entries(question.options).some(([, option]) => {
				return option.includes(search.value!)
			})
		})
	})

	const columns: DataTableColumn<Question>[] = [
		{
			title: 'ID',
			key: 'id',
			width: 100
		},
		{
			title: '标题',
			key: 'title',
			render: item => {
				const lastId = item.relative_path?.split('/')?.at(-1)

				if (!lastId) {
					throw new ApplicationException('相对路径 ID 获取失败')
				}

				return h(NImage, {
					class: 'bg-white',
					previewedImgProps: {
						class: 'bg-white'
					},
					src: Url.generateUsingDomain(
						`/testing/cdn/getImage?relativePath=${item.relative_path}/id_${lastId}.png`,
						Client.kgc_domains[0]
					)
				})
			},
			width: 750
		},
		{
			title: '选项',
			key: 'options',
			render: item => {
				if (!item.options) {
					return
				}

				const optionTexts = Object.entries(item.options).map(
					([index, option]) => {
						const isAnswer = item.answers
							? item.answers.includes(index)
							: false

						return h(
							NText,
							{
								class: 'block',
								type: isAnswer ? 'success' : 'default'
							},
							() => `${index}: ${option}`
						)
					}
				)

				return h(NEl, null, optionTexts)
			}
		},
		{
			title: '题目 ID',
			key: 'question_id'
		},
		{
			title: '相对路径',
			key: 'relative_path'
		},
		{
			title: '答案',
			key: 'answers'
		}
	]

	const missingOptions = computed(() => {
		return result.value.filter(question => {
			return question.options === undefined || isEmpty(question.options)
		})
	})

	const missingAnswers = computed(() => {
		return result.value.filter(question => {
			return (
				question.answers === undefined || question.answers.length <= 0
			)
		})
	})
</script>

<template>
	<n-space vertical>
		<n-space justify="space-between">
			<n-space>
				<n-input v-model:value="search" clearable placeholder="搜索" />

				<n-text>总计: {{ result.length }}</n-text>

				<n-text> 已筛选: {{ result.length - filtered.length }}</n-text>

				<n-text>结果: {{ filtered.length }}</n-text>

				<n-text> 缺失选项: {{ missingOptions.length }}</n-text>

				<n-text> 缺失答案: {{ missingAnswers.length }}</n-text>
			</n-space>
		</n-space>

		<n-data-table
			:columns="columns"
			:data="filtered"
			:scroll-x="1750"
			bordered
			virtual-scroll />
	</n-space>
</template>
