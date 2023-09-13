<script lang="ts" setup>
	import AccountSwitcher from '@/plugins/AccountSwitcher'
	import { DataTableColumn, SelectOption } from 'naive-ui'
	import { createReusableTemplate, toValue } from '@vueuse/core'
	import { Trash } from '@vicons/tabler'
	import { PlusOutlined, UserSwitchOutlined } from '@vicons/antd'
	import LoginTask from '@/plugins/AccountSwitcher/modules/LoginTask.ts'
	import Client from '@/modules/Base/Client.ts'
	import Error from '@/modules/Helper/Error.ts'
	import AccountCreator from '@/plugins/AccountSwitcher/components/AccountCreator.vue'
	import { toRef } from 'vue'
	import CaptchaResolverRegistry from '@/plugins/AccountSwitcher/modules/Registry/CaptchaResolverRegistry.ts'
	import ResultProcessorRegistry from '@/plugins/AccountSwitcher/modules/Registry/ResultProcessorRegistry.ts'
	import Api from '@/modules/Helper/Api.ts'
	import { Account } from '@/plugins/AccountSwitcher/types'

	const props = defineProps<{
		instance: AccountSwitcher
	}>()

	const captchaResolverOptions = computed(() => {
		return Client.container
			.resolve(CaptchaResolverRegistry)
			.toArray()
			.map(item => {
				return {
					label: item.name,
					value: item.id
				} satisfies SelectOption
			})
	})

	const [ActionTemplate, Action] = createReusableTemplate<{
		item: Account
	}>()

	const columns: DataTableColumn<Account>[] = [
		{
			title: '别名',
			key: 'alias'
		},
		{
			title: '用户名',
			key: 'name'
		},
		{
			title: '密码 (MD5)',
			key: 'password'
		},
		{
			title: '操作',
			key: 'action',
			render: account =>
				h(Action, {
					item: account
				})
		}
	]

	async function login(account: Account) {
		try {
			await new LoginTask(account).start()
		} catch (e) {
			Error.handle(e)
		}
	}

	const processors = computed(() => {
		return Client.container.resolve(ResultProcessorRegistry).toArray()
	})

	const currentCaptchaResolver = computed(() => {
		return Client.container
			.resolve(CaptchaResolverRegistry)
			.find(toValue(props.instance.captcha_resolver))
	})

	function remove(item: Account) {
		toRef(props.instance, 'accounts').value = toValue(
			props.instance.accounts
		).filter(account => {
			return account.name !== item.name
		})
	}

	function showCreator() {
		Api.use(({ $dialog }) => {
			const dialog = $dialog.create({
				title: '创建账号',
				showIcon: false,
				content: () =>
					h(AccountCreator, {
						submitText: '保存',
						onSubmit: account => {
							toValue(props.instance.accounts).push(account)
							dialog.destroy()
						}
					})
			})
		})
	}
</script>

<template>
	<ActionTemplate v-slot="{ item }">
		<n-space>
			<n-button @click="login(item)">
				<template #icon>
					<n-icon :component="UserSwitchOutlined" />
				</template>

				切换
			</n-button>

			<n-popconfirm animated @positive-click="remove(item)">
				<template #trigger>
					<n-button type="error">
						<template #icon>
							<n-icon :component="Trash" />
						</template>

						删除
					</n-button>
				</template>

				<n-text>确定要删除此账号吗?</n-text>
			</n-popconfirm>
		</n-space>
	</ActionTemplate>

	<n-space class="mt-5" vertical>
		<n-card title="账号">
			<n-space vertical>
				<n-space justify="end">
					<n-button @click="showCreator">
						<template #icon>
							<n-icon :component="PlusOutlined" />
						</template>

						新建
					</n-button>
				</n-space>

				<n-data-table
					:columns="columns"
					:data="toValue(instance.accounts)" />
			</n-space>
		</n-card>

		<n-card title="设置">
			<n-space justify="space-evenly">
				<n-form-item label="静默登录">
					<n-space align="center" justify="space-between">
						<n-switch
							v-model:value="
								toRef(instance, 'silent_login').value
							" />
						<n-text type="warning"
							>启用后，通知将会被隐藏，届时您将无法查看进度
						</n-text>
					</n-space>
				</n-form-item>

				<n-form-item label="验证码识别器">
					<n-space justify="end">
						<n-select
							v-model:value="
								toRef(instance, 'captcha_resolver').value
							"
							:options="captchaResolverOptions"
							class="w-72" />
					</n-space>
				</n-form-item>

				<n-form-item label="最大重试">
					<n-input-number
						v-model:value="toRef(instance, 'max_retry').value"
						:step="1" />
				</n-form-item>

				<n-form-item label="重试等待 (ms)">
					<n-input-number
						v-model:value="toRef(instance, 'retry_wait').value"
						:step="1" />
				</n-form-item>

				<n-form-item label="处理方式">
					<n-radio-group
						v-model:value="
							toRef(instance, 'result_processor').value
						">
						<template v-for="processor in processors">
							<n-radio-button :value="processor.id"
								>{{ processor.name }}
							</n-radio-button>
						</template>
					</n-radio-group>
				</n-form-item>
			</n-space>
		</n-card>

		<n-card title="验证码识别器设置">
			<Component
				:is="currentCaptchaResolver.renderOption()"
				v-if="currentCaptchaResolver" />
		</n-card>
	</n-space>
</template>