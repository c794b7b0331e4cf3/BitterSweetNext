import Provider from '@/modules/Bootstrap/Provider.ts'
import { runtime } from 'webextension-polyfill'
import ApplicationException from '@/exceptions/ApplicationException.ts'
import Client from '@/modules/Base/Client.ts'
import BackgroundMessageRegistry from '@/plugins/Bundle/modules/Registry/BackgroundMessageRegistry.ts'
import { Function } from 'ts-toolbelt'

export default class MessageHandlerProvider extends Provider {
	register() {
		runtime.onMessage.addListener(
			async (message: { name: string; data: unknown }, sender) => {
				const targetMessage = Client.container
					.resolve(BackgroundMessageRegistry)
					.find(message.name)

				if (targetMessage === null) {
					throw new ApplicationException(
						`消息 ${message.name} 不存在`
					).setLogger(this.logger)
				}

				return await targetMessage.send(
					message.data as Function.Parameters<
						typeof targetMessage.send
					>[0],
					sender
				)
			}
		)
	}
}
