import Action from '@/modules/Action/Action.ts'
import LoginTask from '@/plugins/AccountSwitcher/modules/LoginTask.ts'
import AccountSwitcher from '@/plugins/AccountSwitcher'
import { Account } from '@/plugins/AccountSwitcher/types'
import ActionGroup from '@/modules/Action/ActionGroup.ts'

export default class AccountSwitchAction extends Action {
	readonly id: string
	readonly name: string
	readonly group = ActionGroup.createUsingPlugin(AccountSwitcher)

	constructor(protected readonly _account: Account) {
		super()

		this.id = `${_account.name}.switch`
		this.name = `切换到 ${_account.alias} (${_account.name})`
	}

	async callback() {
		await new LoginTask(this._account).start()
	}
}
