import AutoLearnSource from '@/plugins/Cheater/modules/AutoLearn/AutoLearnSource.ts'
import Testing from '@/plugins/Cheater/modules/App/Testing.ts'
import { injectable } from 'inversify'

@injectable()
export default class SkillList extends AutoLearnSource {
	readonly id = 'skill_list'
	readonly name = '专项技能型'

	readonly cache = new Set<string>()

	async get() {
		if (this.cache.size > 0) {
			return Array.from(this.cache)
		}

		return await Testing.fetchSkillList().then(items => {
			return items.map(([, code, id]) => {
				return `/testing/exam/skillPaper/jinengAuto/${code}/true/${id}`
			})
		})
	}
}
