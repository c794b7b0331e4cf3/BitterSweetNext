import Provider from '@/modules/Bootstrap/Provider.ts'
import { runtime } from 'webextension-polyfill'
import ApplicationException from '@/exceptions/ApplicationException.ts'
import Client from '@/modules/Base/Client.ts'
import BackgroundMessageRegistry from '@/plugins/Bundle/modules/Registry/BackgroundMessageRegistry.ts'

export default class MessageHandlerProvider extends Provider {
	register() {
		runtime.onMessage.addListener(
			async (message: { name: string; data: {} }, sender) => {
				const targetMessage = Client.container
					.get(BackgroundMessageRegistry)
					.find(message.name)

				if (targetMessage === null) {
					throw new ApplicationException(
						`消息 ${message.name} 不存在`
					).setLogger(this.logger)
				}

				return await targetMessage.send(message.data, sender)
			}
		)
	}
}
