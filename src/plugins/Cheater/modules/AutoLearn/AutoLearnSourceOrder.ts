import Client from '@/modules/Base/Client.ts'
import Cheater from '@/plugins/Cheater'
import { injectable } from 'inversify'

@injectable()
export default abstract class AutoLearnSourceOrder {
	abstract readonly id: string
	abstract readonly name: string

	get logger() {
		return Client.container
			.resolve(Cheater)
			.logger.getSubLogger({
				name: '自动刷题来源排序'
			})
			.getSubLogger({
				name: this.name
			})
	}

	abstract get(sources: string[]): string
}
