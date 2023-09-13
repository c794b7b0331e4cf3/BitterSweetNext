import { injectable } from 'inversify'
import { MaybePromise } from '@/types/utils'
import Client from '@/modules/Base/Client.ts'
import Cheater from '@/plugins/Cheater'

@injectable()
export default abstract class AutoLearnSource {
	abstract readonly id: string
	abstract readonly name: string

	get logger() {
		return Client.container
			.resolve(Cheater)
			.logger.getSubLogger({
				name: '自动刷题来源'
			})
			.getSubLogger({
				name: this.name
			})
	}

	abstract get(): MaybePromise<string[]>
}
