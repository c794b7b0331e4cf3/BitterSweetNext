import AutoLearnTarget from '@/plugins/Cheater/modules/AutoLearn/AutoLearnTarget.ts'
import Testing from '@/plugins/Cheater/modules/App/Testing.ts'
import { injectable } from 'inversify'

@injectable()
export default class UnfinishedSkillList extends AutoLearnTarget {
	readonly id = 'unfinished_skill_list'
	readonly name = '未完成的专项技能'
	readonly needValue = false

	async check() {
		const list = await Testing.fetchSkillList()

		return !list.some(([percent]) => {
			return percent < 100
		})
	}
}
