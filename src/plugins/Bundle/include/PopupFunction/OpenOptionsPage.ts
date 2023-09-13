import { SettingOutlined } from '@vicons/antd'
import { injectable } from 'inversify'
import { runtime } from 'webextension-polyfill'
import PopupIconButtonFunction from '@/modules/PopupFunction/PopupIconButtonFunction.ts'

@injectable()
export default class OpenOptionsPage extends PopupIconButtonFunction {
	readonly id = 'open_options_page'
	readonly name = '打开选项页面'
	readonly icon = SettingOutlined

	async callback() {
		await runtime.openOptionsPage()
	}
}
