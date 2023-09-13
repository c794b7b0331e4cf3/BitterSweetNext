import Client from '@/modules/Base/Client.ts'
import { MaybePromise } from '@/types/utils'
import { injectable } from 'inversify'

@injectable()
export default abstract class Provider {
	readonly depends_on: (new () => Provider)[] = []

	get logger() {
		return Client.logger.getSubLogger({
			name: '提供者'
		})
	}

	setup(): MaybePromise<void> {}

	register(): MaybePromise<void> {}

	unregister(): MaybePromise<void> {}
}
