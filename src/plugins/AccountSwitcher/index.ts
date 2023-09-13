import Settings from '@/plugins/AccountSwitcher/components/Settings.vue'
import Storage from '@/modules/Base/Storage.ts'
import Client from '@/modules/Base/Client.ts'
import OpenInNewTab from '@/plugins/AccountSwitcher/include/ResultProcessor/OpenInNewTab.ts'
import Plugin from '@/modules/Plugin/Plugin.ts'
import Provider from '@/modules/Bootstrap/Provider.ts'
import { injectable, postConstruct } from 'inversify'
import { Ref } from 'vue'
import Redirector from '@/plugins/Redirector'
import Bundle from '@/plugins/Bundle'
import { Account } from '@/plugins/AccountSwitcher/types'
import PluginHelper from '@/modules/Helper/Plugin.ts'
import AutoVerifyApi from '@/plugins/AccountSwitcher/include/CaptchaResolver/AutoVerifyApi.ts'

@injectable()
export default class AccountSwitcher extends Plugin {
	readonly id = 'account_switcher'
	readonly name = '账号切换器'
	readonly depends_on = [Bundle, Redirector]

	protected readonly _providers = Object.values(
		import.meta.glob<{
			default: new () => InstanceType<typeof Provider>
		}>('./providers/*', {
			eager: true
		})
	).map(module => {
		return new module.default()
	})

	protected _captcha_resolver!: Ref<string>

	get captcha_resolver() {
		return this._captcha_resolver
	}

	protected _max_retry!: Ref<number>

	get max_retry() {
		return this._max_retry
	}

	protected _retry_wait!: Ref<number>

	get retry_wait() {
		return this._retry_wait
	}

	protected _result_processor!: Ref<string>

	get result_processor() {
		return this._result_processor
	}

	protected _silent_login!: Ref<boolean>

	get silent_login() {
		return this._silent_login
	}

	protected _accounts!: Ref<Account[]>

	get accounts() {
		return this._accounts
	}

	renderOption() {
		return h(Settings, {
			instance: this
		})
	}

	@postConstruct()
	protected setup() {
		super.setup()

		PluginHelper.usingProviders(this._providers, this).then(() => {
			this.events.emit('state.refresh')
		})

		this._accounts = Storage.sync.ref<Account[]>(
			this.generateDataKey('accounts'),
			[]
		)

		this._silent_login = Storage.sync.ref(
			this.generateDataKey('silent_login'),
			false
		)

		this._max_retry = Storage.sync.ref(this.generateDataKey('max_retry'), 3)

		this._retry_wait = Storage.sync.ref(
			this.generateDataKey('retry_wait'),
			1000
		)

		this._captcha_resolver = Storage.sync.ref(
			this.generateDataKey('captcha_resolver'),
			Client.container.resolve(AutoVerifyApi).id
		)

		this._result_processor = Storage.sync.ref(
			this.generateDataKey('open_method'),
			Client.container.resolve(OpenInNewTab).id
		)
	}
}
