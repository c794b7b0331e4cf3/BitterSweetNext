import Settings from '@/plugins/ExperienceEnhancer/components/Settings.vue'
import Provider from '@/modules/Bootstrap/Provider.ts'
import Plugin from '@/modules/Plugin/Plugin.ts'
import { injectable, postConstruct } from 'inversify'
import Bundle from '@/plugins/Bundle'
import PluginHelper from '@/modules/Helper/Plugin.ts'

@injectable()
export default class ExperienceEnhancer extends Plugin {
	readonly id = 'experience_enhancer'
	readonly name = '体验增强'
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
	}
}
