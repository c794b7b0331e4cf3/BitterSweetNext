<script lang="ts" setup>
	import Client from '@/modules/Base/Client.ts'
	import AutoLearnSourceRegistry from '@/plugins/Cheater/modules/Registry/AutoLearnSourceRegistry.ts'
	import AutoLearnSourceOrderRegistry from '@/plugins/Cheater/modules/Registry/AutoLearnSourceOrderRegistry.ts'
	import AutoLearnTargetRegistry from '@/plugins/Cheater/modules/Registry/AutoLearnTargetRegistry.ts'
	import { toValue } from '@vueuse/core'
	import AccountSwitcher from '@/plugins/AccountSwitcher'
	import StartAutoLearn from '@/plugins/Cheater/include/BackgroundMessage/StartAutoLearn.ts'
	import Redirector from '@/plugins/Redirector'
	import { toRef } from 'vue'

	const $emits = defineEmits(['submit'])

	const data = ref<{
		account: string | null
		source: string | null
		order: string | null
		target: string | null
	}>({
		account: null,
		source: null,
		order: null,
		target: null
	})

	const accounts = computed(() => {
		return toValue(Client.container.resolve(AccountSwitcher).accounts)
	})

	const sourceRegistry = Client.container.resolve(AutoLearnSourceRegistry)
	const sourceOrderRegistry = Client.container.resolve(
		AutoLearnSourceOrderRegistry
	)
	const targetRegistry = Client.container.resolve(AutoLearnTargetRegistry)

	const currentTarget = computed(() => {
		if (data.value.target === null) {
			return null
		}

		return targetRegistry.find(data.value.target)
	})

	const valid = computed(() => {
		const target = toValue(currentTarget)

		return (
			data.value.account !== null &&
			data.value.source !== null &&
			data.value.order !== null &&
			data.value.target !== null &&
			target !== null &&
			target.value !== null
		)
	})

	Client.router.push({})

	function start() {
		if (!valid.value) {
			return
		}

		Client.container.resolve(StartAutoLearn).send({
			account: data.value.account!,
			source: data.value.source!,
			order: data.value.order!,
			target: data.value.target!
		})

		$emits('submit')
	}
</script>

<template>
	<n-space vertical>
		<n-space justify="space-between">
			<n-form-item label="来源">
				<n-radio-group v-model:value="data.source">
					<template v-for="item in sourceRegistry.toArray()">
						<n-radio-button :label="item.name" :value="item.id" />
					</template>
				</n-radio-group>
			</n-form-item>

			<n-form-item label="顺序">
				<n-radio-group v-model:value="data.order">
					<template v-for="item in sourceOrderRegistry.toArray()">
						<n-radio-button :label="item.name" :value="item.id" />
					</template>
				</n-radio-group>
			</n-form-item>
		</n-space>

		<n-form-item label="目标">
			<n-radio-group v-model:value="data.target">
				<template v-for="item in targetRegistry.toArray()">
					<n-radio-button :label="item.name" :value="item.id" />
				</template>
			</n-radio-group>
		</n-form-item>

		<n-form-item
			v-if="currentTarget !== null && currentTarget.needValue"
			label="目标值">
			<n-input-number v-model:value="currentTarget.value" :step="1" />
		</n-form-item>

		<n-form-item label="域名 (跟随重定向插件)">
			<n-radio-group
				v-model:value="
					toRef(Client.container.resolve(Redirector), 'target').value
				">
				<template v-for="item in Client.kgc_domains">
					<n-radio-button :label="item" :value="item" />
				</template>
			</n-radio-group>
		</n-form-item>

		<n-form-item label="账号">
			<n-radio-group v-model:value="data.account">
				<template v-for="item in accounts">
					<n-radio-button
						:label="`${item.alias} (${item.name})`"
						:value="item.name" />
				</template>
			</n-radio-group>

			<n-space class="w-full" justify="center">
				<n-empty v-if="accounts.length <= 0">
					没有账号,
					<n-button
						text
						type="primary"
						@click="
							Client.router.push({
								name: Client.container
									.resolve(AccountSwitcher)
									.menu.generateDataKey('route')
							})
						">
						点击跳转创建
					</n-button>
				</n-empty>
			</n-space>
		</n-form-item>

		<n-space justify="center">
			<n-button :disabled="!valid" @click="start">开始刷题</n-button>
		</n-space>
	</n-space>
</template>