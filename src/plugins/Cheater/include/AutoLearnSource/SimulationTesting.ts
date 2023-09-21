import AutoLearnSource from '@/plugins/Cheater/modules/AutoLearn/AutoLearnSource.ts'
import Testing from '@/plugins/Cheater/modules/App/Testing.ts'
import { injectable } from 'inversify'

@injectable()
export default class SimulationTesting extends AutoLearnSource {
	readonly id = 'simulation_testing'
	readonly name = '模拟真题型'

	readonly cache = new Set<string>()

	async get() {
		if (this.cache.size > 0) {
			return Array.from(this.cache)
		}

		return await Testing.fetchSimulationTesting()
			.then(code => {
				return [`/testing/exam/random/moni/${code}`]
			})
			.then(items => {
				items.forEach(item => {
					this.cache.add(item)
				})

				return items
			})
	}
}
