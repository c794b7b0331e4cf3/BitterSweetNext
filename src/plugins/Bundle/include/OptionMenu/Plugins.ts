import { NEmpty } from 'naive-ui'
import OptionMenu from '@/modules/Menu/OptionMenu.ts'
import Client from '@/modules/Base/Client.ts'
import PluginRegistry from '@/modules/Registry/PluginRegistry.ts'
import { injectable } from 'inversify'

@injectable()
export default class Plugins extends OptionMenu {
	readonly id = 'plugins'
	readonly name = '插件'

	protected readonly _children = computed(() => {
		return Client.container
			.resolve(PluginRegistry)
			.toArray()
			.sort((prev, next) => {
				const target = 'bundle'

				if (prev.id === target) {
					return -1
				}

				if (next.id === target) {
					return 1
				}

				return 0
			})
			.map(plugin => {
				return plugin.menu
			})
	})

	render() {
		return h(NEmpty)
	}
}
