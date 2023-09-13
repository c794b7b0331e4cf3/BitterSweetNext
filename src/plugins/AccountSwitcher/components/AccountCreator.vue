<script lang="ts" setup>
	import AccountSwitcher from '@/plugins/AccountSwitcher'
	import { FormInst, FormRules } from 'naive-ui'
	import Client from '@/modules/Base/Client.ts'
	import { MD5 } from 'crypto-js'
	import ApplicationException from '@/exceptions/ApplicationException.ts'

	withDefaults(
		defineProps<{
			requireAlias?: boolean
			submitText?: string
		}>(),
		{
			requireAlias: true,
			submitText: '提交'
		}
	)

	const logger = Client.container
		.resolve(AccountSwitcher)
		.logger.getSubLogger({
			name: '账号创建'
		})

	const $emits = defineEmits(['submit'])
	const form = ref<FormInst>()

	const rules: FormRules = {
		alias: {
			required: true,
			message: '请输入别名'
		},
		name: {
			required: true,
			message: '请输入用户名'
		},
		password: {
			required: true,
			message: '请输入密码'
		}
	}

	const data = ref({
		alias: '',
		name: '',
		password: ''
	})

	function submit() {
		if (!form.value) {
			throw new ApplicationException('表单获取失败').setLogger(logger)
		}

		form.value.restoreValidation()
		form.value.validate(errors => {
			if (!errors) {
				$emits('submit', {
					alias: data.value.alias,
					name: data.value.name,
					password: MD5(data.value.password).toString()
				})
			}
		})
	}
</script>

<template>
	<n-form ref="form" :model="data" :rules="rules">
		<n-form-item v-if="requireAlias" label="别名" path="alias">
			<n-input v-model:value="data.alias" />
		</n-form-item>

		<n-form-item label="用户名" path="name">
			<n-input v-model:value="data.name" />
		</n-form-item>

		<n-form-item label="密码" path="password">
			<n-input
				v-model:value="data.password"
				show-password-on="mousedown"
				type="password" />
		</n-form-item>

		<n-space justify="center">
			<n-button class="w-20" @click="submit">{{ submitText }}</n-button>
		</n-space>
	</n-form>
</template>