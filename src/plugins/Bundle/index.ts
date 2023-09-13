import Provider from '@/modules/Bootstrap/Provider.ts'
import Plugin from '@/modules/Plugin/Plugin.ts'
import { injectable, postConstruct } from 'inversify'
import PluginHelper from '@/modules/Helper/Plugin.ts'

@injectable()
export default class Bundle extends Plugin {
	readonly id = 'bundle'
	readonly name = '捆绑'
	readonly initialState = true

	protected readonly _providers = Object.values(
		import.meta.glob<{
			default: new () => InstanceType<typeof Provider>
		}>('./providers/*', {
			eager: true
		})
	).map(module => {
		return new module.default()
	})

	@postConstruct()
	protected setup() {
		super.setup()

		PluginHelper.usingProviders(this._providers, this).then(() => {
			this.events.emit('state.refresh')
		})
	}
}
