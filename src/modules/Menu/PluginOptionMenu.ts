import OptionMenu from '@/modules/Menu/OptionMenu.ts'
import { Plug } from '@vicons/tabler'
import PluginOption from '@/components/Shared/PluginOption.vue'
import Plugin from '@/modules/Plugin/Plugin.ts'
import { injectable } from 'inversify'

@injectable()
export default class PluginOptionMenu extends OptionMenu {
	readonly id
	readonly name
	readonly icon = Plug

	constructor(
		protected readonly _plugin: InstanceType<typeof Plugin>,
		protected readonly _items?: OptionMenu[]
	) {
		super()

		this.id = _plugin.generateDataKey('option_menu')
		this.name = _plugin.name
	}

	get children() {
		return toValue(this._plugin.state) ? this._items ?? null : null
	}

	render() {
		return h(PluginOption, {
			instance: this._plugin
		})
	}
}
