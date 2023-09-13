import Switcher from '@/plugins/AccountSwitcher/components/Switcher.vue'
import AccountSwitcher from '@/plugins/AccountSwitcher'
import LoginTask from '@/plugins/AccountSwitcher/modules/LoginTask.ts'
import Action from '@/modules/Action/Action.ts'
import PluginActionGroup from '@/modules/Action/PluginActionGroup.ts'
import Error from '@/modules/Helper/Error.ts'
import Client from '@/modules/Base/Client.ts'
import ApplicationException from '@/exceptions/ApplicationException.ts'
import { injectable } from 'inversify'
import Api from '@/modules/Helper/Api.ts'
import { Account } from '@/plugins/AccountSwitcher/types'

@injectable()
export default class OpenAccountSwitcher extends Action {
	readonly id = Client.container
		.resolve(AccountSwitcher)
		.generateDataKey('open_account_switcher')

	readonly name = '打开账号切换器'
	readonly group = new PluginActionGroup(AccountSwitcher)

	readonly initialKey = '`'
	protected _created = false

	callback() {
		if (this._created) {
			throw new ApplicationException('禁止重复调用')
				.setLogger(this.logger)
				.shouldReport()
		}

		Api.use(({ $dialog }) => {
			const dialog = $dialog.create({
				title: '账号切换',
				showIcon: false,
				content: () =>
					h(Switcher, {
						instance: Client.container.resolve(AccountSwitcher),
						onSubmit: async (account: Account) => {
							try {
								await new LoginTask(account).start()
								dialog.destroy()
							} catch (e) {
								Error.handle(e)
							}
						}
					}),
				onAfterLeave: () => {
					this._created = false
				}
			})
		})

		this._created = true
	}
}
