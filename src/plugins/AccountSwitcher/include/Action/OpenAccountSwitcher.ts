import Switcher from '@/plugins/AccountSwitcher/components/Switcher.vue'
import AccountSwitcher from '@/plugins/AccountSwitcher'
import LoginTask from '@/plugins/AccountSwitcher/modules/LoginTask.ts'
import Action from '@/modules/Action/Action.ts'
import PluginActionGroup from '@/modules/Action/PluginActionGroup.ts'
import Error from '@/modules/Helper/Error.ts'
import Client from '@/modules/Base/Client.ts'
import { injectable, postConstruct } from 'inversify'
import Api from '@/modules/Helper/Api.ts'
import { Account } from '@/plugins/AccountSwitcher/types'
import { DialogReactive } from 'naive-ui'
import ApplicationException from '@/exceptions/ApplicationException.ts'
import { Nullable } from '@/types/utils'

@injectable()
export default class OpenAccountSwitcher extends Action {
	readonly id = Client.container
		.resolve(AccountSwitcher)
		.generateDataKey('open_account_switcher')

	readonly name = '打开账号切换器'
	readonly group = new PluginActionGroup(AccountSwitcher)

	protected _dialog: Nullable<DialogReactive> = null

	callback() {
		if (this._dialog !== null) {
			throw new ApplicationException('禁止重复调用').setLogger(
				this.logger
			)
		}

		Api.use(({ $dialog }) => {
			this._dialog = $dialog.create({
				title: '账号切换',
				showIcon: false,
				content: () =>
					h(Switcher, {
						instance: Client.container.resolve(AccountSwitcher),
						onSubmit: async (account: Account) => {
							try {
								await new LoginTask(account).start()
							} catch (e) {
								Error.handle(e)
							} finally {
								this._dialog?.destroy()
							}
						}
					}),
				onAfterLeave: () => {
					this._dialog = null
				}
			})
		})
	}

	@postConstruct()
	protected setup() {
		super.setup('`')
	}
}
