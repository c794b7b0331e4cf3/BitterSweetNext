import Provider from '@/modules/Bootstrap/Provider.ts'
import Client from '@/modules/Base/Client.ts'
import AccountSwitcher from '@/plugins/AccountSwitcher'
import { WatchStopHandle } from 'vue'
import Action from '@/modules/Action/Action.ts'
import AccountSwitchAction from '@/plugins/AccountSwitcher/modules/Action/AccountSwitchAction.ts'
import ActionRegistry from '@/plugins/Bundle/modules/Registry/ActionRegistry.ts'

export default class AccountSwitchActionProvider extends Provider {
	protected readonly _registeredActions = new Set<
		InstanceType<typeof Action>
	>()

	protected readonly _watchers = new Set<WatchStopHandle>()

	register() {
		this._watchers.add(
			watch(
				toRef(Client.container.resolve(AccountSwitcher), 'accounts'),
				newAccounts => {
					this._unbindAllActions()

					newAccounts.forEach(account => {
						const action = new AccountSwitchAction(account)
						Client.container.resolve(ActionRegistry).add(action)
						this._registeredActions.add(action)
					})
				},
				{
					deep: true,
					immediate: true
				}
			)
		)
	}

	unregister() {
		this._unbindAllActions()
		this._watchers.forEach(stopWatch => {
			stopWatch()
		})

		this._watchers.clear()
	}

	protected _unbindAllActions() {
		this._registeredActions.forEach(action => {
			Client.container.resolve(ActionRegistry).delete(action)
		})

		this._registeredActions.clear()
	}
}
