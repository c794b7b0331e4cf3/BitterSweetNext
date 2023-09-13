import Provider from '@/modules/Bootstrap/Provider.ts'
import { browserAction, pageAction } from 'webextension-polyfill'

export default class PageActionHandlerProvider extends Provider {
	register() {
		pageAction.onClicked.addListener(async () => {
			await browserAction.openPopup()
		})
	}
}
