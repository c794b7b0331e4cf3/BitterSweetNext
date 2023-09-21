import OptionMenu from '@/modules/Menu/OptionMenu.ts'
import { Plug } from '@vicons/tabler'
import PluginOption from '@/components/Shared/PluginOption.vue'
import Plugin from '@/modules/Plugin/Plugin.ts'
import { injectable } from 'inversify'
import Menu from '@/modules/Menu/Menu.ts'

@injectable()
export default class PluginOptionMenu extends OptionMenu {
	readonly id
	readonly name
	readonly icon = Plug

	protected readonly _children = computed(() => {
		return toValue(this._plugin.state) ? this._items : []
	})

	constructor(
		protected readonly _plugin: InstanceType<typeof Plugin>,
		protected readonly _items: Menu[] = []
	) {
		super()

		this.id = _plugin.generateDataKey('option_menu')
		this.name = _plugin.name
	}

	render() {
		return h(PluginOption, {
			instance: this._plugin
		})
	}
}
