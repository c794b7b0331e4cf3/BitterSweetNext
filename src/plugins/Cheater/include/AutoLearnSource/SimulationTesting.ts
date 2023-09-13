import AutoLearnSource from '@/plugins/Cheater/modules/AutoLearn/AutoLearnSource.ts'
import Testing from '@/plugins/Cheater/modules/App/Testing.ts'
import { injectable } from 'inversify'

@injectable()
export default class SimulationTesting extends AutoLearnSource {
	readonly id = 'simulation_testing'
	readonly name = '模拟真题型'

	async get() {
		const code = await Testing.fetchSimulationTesting()
		return [`/testing/exam/random/moni/${code}`]
	}
}
