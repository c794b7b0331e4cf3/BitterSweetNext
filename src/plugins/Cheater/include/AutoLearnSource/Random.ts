import AutoLearnSource from '@/plugins/Cheater/modules/AutoLearn/AutoLearnSource.ts'
import Client from '@/modules/Base/Client.ts'
import AutoLearnSourceRegistry from '@/plugins/Cheater/modules/Registry/AutoLearnSourceRegistry.ts'
import { sample } from 'remeda'
import ApplicationException from '@/exceptions/ApplicationException.ts'
import { injectable } from 'inversify'

@injectable()
export default class Random extends AutoLearnSource {
	readonly id = 'random'
	readonly name = '随机'

	async get() {
		const target = sample(
			Client.container
				.resolve(AutoLearnSourceRegistry)
				.toArray()
				.filter(item => {
					return this.id !== item.id
				}),
			1
		)[0]

		if (target === undefined) {
			throw new ApplicationException('来源获取失败').setLogger(
				this.logger
			)
		}

		return target.get()
	}
}
