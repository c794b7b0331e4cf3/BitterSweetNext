import { MaybePromise } from '@/types/utils'
import { injectable } from 'inversify'
import Client from '@/modules/Base/Client.ts'
import Cheater from '@/plugins/Cheater'

@injectable()
export default abstract class AutoLearnTarget {
	abstract readonly id: string
	abstract readonly name: string
	abstract readonly needValue: boolean

	value = 0

	get logger() {
		return Client.container
			.resolve(Cheater)
			.logger.getSubLogger({
				name: '自动刷题目标'
			})
			.getSubLogger({
				name: this.name
			})
	}

	abstract check(): MaybePromise<boolean>
}
