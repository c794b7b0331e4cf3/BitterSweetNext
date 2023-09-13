import Provider from '@/modules/Bootstrap/Provider.ts'
import { WatchStopHandle } from 'vue'
import hotkeys from 'hotkeys-js'
import Client from '@/modules/Base/Client.ts'
import ActionRegistry from '@/plugins/Bundle/modules/Registry/ActionRegistry.ts'
import Error from '@/modules/Helper/Error.ts'
import { watchTriggerable } from '@vueuse/core'

export default class ActionHotkeyHandlerProvider extends Provider {
	register() {
		const registry = Client.container.resolve(ActionRegistry)
		const watchers = new Set<WatchStopHandle>()

		const { trigger } = watchTriggerable(
			toRef(registry, 'items'),
			items => {
				watchers.forEach(stopWatch => {
					stopWatch()
				})

				watchers.clear()
				hotkeys.unbind()

				items.forEach(action => {
					try {
						const key = toValue(action.key)

						if (key === null) {
							action.logger.info('跳过绑定, 未配置快捷键')
							return
						}

						hotkeys(key, () => {
							try {
								action.callback()
							} catch (e) {
								Error.handle(e)
							}
						})

						watchers.add(watch(toRef(action, 'key'), trigger))
					} catch (e) {
						Error.handle(e)
					}
				})
			},
			{
				immediate: true
			}
		)

		registry.events.on('*', trigger)
	}
}
