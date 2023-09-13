import Action from '@/modules/Action/Action.ts'
import LoginTask from '@/plugins/AccountSwitcher/modules/LoginTask.ts'
import PluginActionGroup from '@/modules/Action/PluginActionGroup.ts'
import AccountSwitcher from '@/plugins/AccountSwitcher'
import { Account } from '@/plugins/AccountSwitcher/types'

export default class AccountSwitchAction extends Action {
	readonly id: string
	readonly name: string
	readonly group = new PluginActionGroup(AccountSwitcher)

	constructor(protected readonly _account: Account) {
		super()

		this.id = `${_account.name}.switch`
		this.name = `切换到 ${_account.alias} (${_account.name})`
	}

	async callback() {
		await new LoginTask(this._account).start()
	}
}
