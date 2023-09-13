import AutoLearnSourceOrder from '@/plugins/Cheater/modules/AutoLearn/AutoLearnSourceOrder.ts'
import { sample } from 'remeda'
import ApplicationException from '@/exceptions/ApplicationException.ts'
import { injectable } from 'inversify'

@injectable()
export default class Random extends AutoLearnSourceOrder {
	readonly id = 'random'
	readonly name = '随机'

	get(sources: string[]) {
		const result = sample(sources, 1)[0]

		if (result === undefined) {
			throw new ApplicationException('随机获取失败').setLogger(
				this.logger
			)
		}

		return result
	}
}
