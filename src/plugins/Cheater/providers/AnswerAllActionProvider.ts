import Provider from '@/modules/Bootstrap/Provider.ts'
import Action from '@/modules/Action/Action.ts'
import Client from '@/modules/Base/Client.ts'
import { watchTriggerable } from '@vueuse/core'
import ActionRegistry from '@/plugins/Bundle/modules/Registry/ActionRegistry.ts'
import AnswerLoaderRegistry from '@/plugins/Cheater/modules/Registry/AnswerLoaderRegistry.ts'
import AnswerAllAction from '@/plugins/Cheater/modules/Action/AnswerAllAction.ts'

export default class AnswerAllActionProvider extends Provider {
	protected readonly _registeredActions = new Set<
		InstanceType<typeof Action>
	>()

	register() {
		const registry = Client.container.get(AnswerLoaderRegistry)

		const { trigger } = watchTriggerable(
			toRef(registry, 'items'),
			items => {
				this._unbindAllActions()

				items.forEach(loader => {
					const action = new AnswerAllAction(loader)
					Client.container.get(ActionRegistry).add(action)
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
			Client.container.get(ActionRegistry).delete(action)
		})

		this._registeredActions.clear()
	}
}
