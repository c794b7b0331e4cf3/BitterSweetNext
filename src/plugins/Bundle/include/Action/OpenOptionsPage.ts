import Bundle from '@/plugins/Bundle'
import Action from '@/modules/Action/Action.ts'
import { injectable, postConstruct } from 'inversify'
import Client from '@/modules/Base/Client.ts'
import OpenOptionsPageMessage from '@/plugins/Bundle/include/BackgroundMessage/OpenOptionsPage.ts'
import ActionGroup from '@/modules/Action/ActionGroup.ts'

@injectable()
export default class OpenOptionsPage extends Action {
	readonly id = 'open_options_page'
	readonly name = '打开选项页面'
	readonly group = ActionGroup.createUsingPlugin(Bundle)

	async callback() {
		await Client.container.resolve(OpenOptionsPageMessage).send()
	}

	@postConstruct()
	protected setup() {
		super.setup('F8')
	}
}
