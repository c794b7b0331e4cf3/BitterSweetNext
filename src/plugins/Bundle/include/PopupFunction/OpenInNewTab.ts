import { runtime } from 'webextension-polyfill'
import { AppWindow } from '@vicons/tabler'
import ApplicationException from '@/exceptions/ApplicationException.ts'
import { injectable } from 'inversify'
import PopupIconButtonFunction from '@/modules/PopupFunction/PopupIconButtonFunction.ts'

@injectable()
export default class OpenInNewTab extends PopupIconButtonFunction {
	readonly id = 'open_in_new_tab'
	readonly name = '在新标签页中打开'
	readonly icon = AppWindow

	callback() {
		const manifest = runtime.getManifest()
		const URL = manifest.browser_action?.default_popup

		if (URL === undefined) {
			throw new ApplicationException('Popup 地址获取失败').setLogger(
				this.logger
			)
		}

		open(URL)
	}
}
