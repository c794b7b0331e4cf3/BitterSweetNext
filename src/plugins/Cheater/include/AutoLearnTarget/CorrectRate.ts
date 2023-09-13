import { injectable, postConstruct } from 'inversify'
import AutoLearnTarget from '@/plugins/Cheater/modules/AutoLearn/AutoLearnTarget.ts'
import QuestionAnswerStatistic from '@/modules/App/QuestionAnswerStatistic.ts'

@injectable()
export default class CorrectRate extends AutoLearnTarget {
	readonly id = 'correct_rate'
	readonly name = '正确率'
	readonly needValue = true

	async check() {
		const [, , rate] = await QuestionAnswerStatistic.loadToday()
		return rate >= this.value
	}

	@postConstruct()
	protected setup() {
		this.value = 100
	}
}
