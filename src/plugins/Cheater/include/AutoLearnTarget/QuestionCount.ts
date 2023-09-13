import AutoLearnTarget from '@/plugins/Cheater/modules/AutoLearn/AutoLearnTarget.ts'
import QuestionAnswerStatistic from '@/modules/App/QuestionAnswerStatistic.ts'
import { injectable, postConstruct } from 'inversify'

@injectable()
export default class QuestionCount extends AutoLearnTarget {
	readonly id = 'question_count'
	readonly name = '答题量'
	readonly needValue = true

	async check() {
		const [count] = await QuestionAnswerStatistic.loadToday()
		return count >= this.value
	}

	@postConstruct()
	protected setup() {
		this.value = 1000
	}
}
