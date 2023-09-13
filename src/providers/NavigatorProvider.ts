import Provider from '@/modules/Bootstrap/Provider.ts'
import Client from '@/modules/Base/Client.ts'
import Navigator from '@/modules/Base/Navigator.ts'

export default class NavigatorProvider extends Provider {
	register() {
		Client.container.bind(Navigator).toSelf().inSingletonScope()
	}
}
