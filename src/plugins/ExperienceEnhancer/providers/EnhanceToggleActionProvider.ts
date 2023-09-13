import Provider from '@/modules/Bootstrap/Provider.ts'
import Client from '@/modules/Base/Client.ts'
import ActionRegistry from '@/plugins/Bundle/modules/Registry/ActionRegistry.ts'
import EnhanceRegistry from '@/plugins/ExperienceEnhancer/modules/Registry/EnhanceRegistry.ts'
import EnhanceToggleAction from '@/plugins/ExperienceEnhancer/modules/Action/EnhanceToggleAction.ts'
import Action from '@/modules/Action/Action.ts'
import { watchTriggerable } from '@vueuse/core'

export default class EnhanceToggleActionProvider extends Provider {
	protected readonly _registeredActions = new Set<
		InstanceType<typeof Action>
	>()

	register() {
		const registry = Client.container.resolve(EnhanceRegistry)

		const { trigger } = watchTriggerable(
			toRef(registry, 'items'),
			items => {
				this._unbindAllActions()

				items.forEach(enhance => {
					const action = new EnhanceToggleAction(enhance)
					Client.container.resolve(ActionRegistry).add(action)
					this._registeredActions.add(action)
				})
			},
			{
				immediate: true
			}
		)

		registry.events.on('*', trigger)
	}

	unregister() {
		this._unbindAllActions()
	}

	protected _unbindAllActions() {
		this._registeredActions.forEach(action => {
			Client.container.resolve(ActionRegistry).delete(action)
		})

		this._registeredActions.clear()
	}
}
