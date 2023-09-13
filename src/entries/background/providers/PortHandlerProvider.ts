import Provider from '@/modules/Bootstrap/Provider.ts'
import { runtime } from 'webextension-polyfill'
import Client from '@/modules/Base/Client.ts'
import ApplicationException from '@/exceptions/ApplicationException.ts'
import BackgroundPortRegistry from '@/plugins/Bundle/modules/Registry/BackgroundPortRegistry.ts'

export default class PortHandlerProvider extends Provider {
	register() {
		runtime.onConnect.addListener(async port => {
			const targetPort = Client.container
				.resolve(BackgroundPortRegistry)
				.find(port.name)

			if (targetPort === null) {
				throw new ApplicationException(
					`消息端口 ${port.name} 不存在`
				).setLogger(this.logger)
			}

			return targetPort.addReceiver(port)
		})
	}
}
