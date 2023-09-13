import Storage from '@/modules/Base/Storage.ts'
import Client from '@/modules/Base/Client.ts'
import Provider from '@/modules/Bootstrap/Provider.ts'
import Plugin from '@/modules/Plugin/Plugin.ts'
import { injectable, postConstruct } from 'inversify'
import { Ref } from 'vue'
import Settings from '@/plugins/Redirector/components/Settings.vue'
import Bundle from '@/plugins/Bundle'
import Url from '@/modules/Helper/Url.ts'
import TransferCookies from '@/plugins/Redirector/include/BackgroundMessage/TransferCookies.ts'
import PluginHelper from '@/modules/Helper/Plugin.ts'

@injectable()
export default class Redirector extends Plugin {
	readonly id = 'redirector'
	readonly name = '重定向'
	readonly depends_on = [Bundle]

	protected readonly _providers = Object.values(
		import.meta.glob<{
			default: new () => InstanceType<typeof Provider>
		}>('./providers/*', {
			eager: true
		})
	).map(module => {
		return new module.default()
	})

	protected _target!: Ref<string>

	get target() {
		return this._target
	}

	async install() {
		if (Client.kgc_domains.includes(location.host)) {
			await Client.container.resolve(TransferCookies).send({
				sources: Client.kgc_domains.filter(
					domain => location.host !== domain
				),
				target: toValue(this._target)
			})

			if (location.host !== toValue(this._target)) {
				location.href = Url.generateUsingDomain(
					location.pathname,
					toValue(this._target)
				)
			}
		}

		super.install()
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

		this._target = Storage.sync.ref(
			this.generateDataKey('target'),
			Client.kgc_domains[0]
		)
	}
}
