import Provider from '@/modules/Bootstrap/Provider.ts'
import Client from '@/modules/Base/Client.ts'
import PluginProvider from '@/providers/PluginProvider.ts'
import PluginRegistry from '@/modules/Registry/PluginRegistry.ts'
import { watchTriggerable } from '@vueuse/core'

export default class PluginStateHandlerProvider extends Provider {
	readonly depends_on = [PluginProvider]

	register() {
		Client.container
			.resolve(PluginRegistry)
			.toArray()
			.forEach(plugin => {
				const { trigger } = watchTriggerable(
					toRef(plugin, 'state'),
					newState => {
						if (plugin.running) {
							plugin.events.emit('disable')
						}

						if (newState) {
							plugin.events.emit('enable')
						}
					},
					{
						immediate: true
					}
				)

				plugin.events.on('state.refresh', trigger)
			})
	}
}
