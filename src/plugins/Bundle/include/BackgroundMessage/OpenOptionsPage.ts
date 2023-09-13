import { runtime } from 'webextension-polyfill'
import BackgroundMessage from '@/modules/Background/BackgroundMessage.ts'
import { injectable } from 'inversify'

@injectable()
export default class OpenOptionsPage extends BackgroundMessage {
	readonly id = 'open_options_page'
	readonly name = '打开选项页面'

	protected async callback() {
		await runtime.openOptionsPage()
	}
}
