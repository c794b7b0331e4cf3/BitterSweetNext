import Bundle from '@/plugins/Bundle'
import Action from '@/modules/Action/Action.ts'
import PluginActionGroup from '@/modules/Action/PluginActionGroup.ts'
import { injectable } from 'inversify'
import Client from '@/modules/Base/Client.ts'
import OpenOptionsPageMessage from '@/plugins/Bundle/include/BackgroundMessage/OpenOptionsPage.ts'

@injectable()
export default class OpenOptionsPage extends Action {
	readonly id = 'open_options_page'
	readonly name = '打开选项页面'
	readonly group = new PluginActionGroup(Bundle)

	readonly initialKey = 'F8'

	async callback() {
		await Client.container.resolve(OpenOptionsPageMessage).send()
	}
}
