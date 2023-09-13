import Settings from '@/plugins/Cheater/components/Settings.vue'
import Storage from '@/modules/Base/Storage.ts'
import Provider from '@/modules/Bootstrap/Provider.ts'
import AccountSwitcher from '@/plugins/AccountSwitcher'
import ExperienceEnhancer from '@/plugins/ExperienceEnhancer'
import Plugin from '@/modules/Plugin/Plugin.ts'
import { injectable, postConstruct } from 'inversify'
import { Ref } from 'vue'
import Bundle from '@/plugins/Bundle'
import Redirector from '@/plugins/Redirector'
import PluginOptionMenu from '@/modules/Menu/PluginOptionMenu.ts'
import Client from '@/modules/Base/Client.ts'
import OptionMenu from '@/modules/Menu/OptionMenu.ts'
import PluginHelper from '@/modules/Helper/Plugin.ts'

@injectable()
export default class Cheater extends Plugin {
	readonly id = 'cheater'
	readonly name = '骗子'

	readonly depends_on = [
		Bundle,
		AccountSwitcher,
		ExperienceEnhancer,
		Redirector
	]

	protected readonly _providers = Object.values(
		import.meta.glob<{
			default: new () => InstanceType<typeof Provider>
		}>('./providers/*', {
			eager: true
		})
	).map(module => {
		return new module.default()
	})

	get menu(): PluginOptionMenu {
		return new PluginOptionMenu(
			this,
			Object.values(
				import.meta.glob<{
					default: new () => InstanceType<typeof OptionMenu>
				}>('@/plugins/Cheater/include/OptionMenu/*', {
					eager: true
				})
			).map(module => {
				return Client.container.resolve(module.default)
			})
		)
	}

	protected _silent!: Ref<boolean>

	get silent() {
		return this._silent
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

		this._silent = Storage.sync.ref(this.generateDataKey('silent'), false)
	}
}
