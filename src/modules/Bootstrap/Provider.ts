import Client from '@/modules/Base/Client.ts'
import { Construct, MaybePromise } from '@/types/utils'
import { injectable } from 'inversify'
import { HasDepends, Loggable } from '@/types/interfaces'

@injectable()
export default abstract class Provider
	implements Loggable, HasDepends<Provider>
{
	readonly depends_on: Construct<Provider>[] = []

	get logger() {
		return Client.logger.getSubLogger({
			name: '提供者'
		})
	}

	setup(): MaybePromise<void> {}

	register(): MaybePromise<void> {}

	unregister(): MaybePromise<void> {}
}
