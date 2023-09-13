import Provider from '@/modules/Bootstrap/Provider.ts'
import Client from '@/modules/Base/Client.ts'
import { WatchStopHandle } from 'vue'
import Enhance from '@/plugins/ExperienceEnhancer/modules/Enhance/Enhance.ts'
import EnhanceRegistry from '@/plugins/ExperienceEnhancer/modules/Registry/EnhanceRegistry.ts'
import EnhanceProvider from '@/plugins/ExperienceEnhancer/providers/EnhanceProvider.ts'
import { watchTriggerable } from '@vueuse/core'

export default class EnhanceStateHandlerProvider extends Provider {
	readonly depends_on = [EnhanceProvider]

	protected readonly _watchers = new Set<WatchStopHandle>()

	register() {
		if (Client.runtime !== 'content_script') {
			return
		}

		const registry = Client.container.resolve(EnhanceRegistry)

		const { trigger } = watchTriggerable(
			toRef(registry, 'items'),
			items => {
				this.unregister()

				items.forEach((enhance: InstanceType<typeof Enhance>) => {
					this._watchers.add(
						watch(
							toRef(enhance, 'state'),
							newState => {
								if (enhance.running) {
									enhance.events.emit('disable')
								}

								if (newState) {
									enhance.events.emit('enable')
								}
							},
							{
								immediate: true
							}
						)
					)
				})
			},
			{
				immediate: true
			}
		)

		registry.events.on('*', trigger)
	}

	unregister() {
		this._watchers.forEach(stopWatch => {
			stopWatch()
		})

		this._watchers.clear()
	}
}
