<script lang="ts" setup>
	import AccountSwitcher from '@/plugins/AccountSwitcher'
	import Wrapper from '@/components/Shared/Wrapper.vue'
	import AccountCreator from '@/plugins/AccountSwitcher/components/AccountCreator.vue'
	import { toValue } from '@vueuse/core'
	import { Account } from '@/plugins/AccountSwitcher/types'

	defineProps<{
		instance: AccountSwitcher
	}>()

	const $emits = defineEmits(['submit'])

	function submit(account: Account) {
		$emits('submit', account)
	}
</script>

<template>
	<Wrapper>
		<n-space justify="center" vertical>
			<n-space :wrap-item="false" justify="center">
				<n-list bordered hoverable>
					<template v-for="account in toValue(instance.accounts)">
						<n-list-item>
							<n-space align="center" justify="space-between">
								<n-thing
									:description="account.name"
									:title="account.alias" />
								<n-button @click="submit(account)"
									>切换
								</n-button>
							</n-space>
						</n-list-item>
					</template>

					<n-list-item v-if="toValue(instance.accounts).length <= 0">
						<n-empty />
					</n-list-item>
				</n-list>
			</n-space>

			<n-divider>自定义登录</n-divider>

			<n-space justify="center">
				<AccountCreator
					:require-alias="false"
					submit-text="登录"
					@submit="submit" />
			</n-space>
		</n-space>
	</Wrapper>
</template>