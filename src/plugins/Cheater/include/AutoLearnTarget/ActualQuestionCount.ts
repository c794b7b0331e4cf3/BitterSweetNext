import { injectable, postConstruct } from 'inversify'
import AutoLearnTarget from '@/plugins/Cheater/modules/AutoLearn/AutoLearnTarget.ts'
import QuestionAnswerStatistic from '@/modules/App/QuestionAnswerStatistic.ts'
import Client from '@/modules/Base/Client.ts'

@injectable()
export default class ActualQuestionCount extends AutoLearnTarget {
	readonly id = 'actual_question_count'
	readonly name = '实际答题量'
	readonly needValue = true

	async check() {
		const [, count] = await Client.container
			.resolve(QuestionAnswerStatistic)
			.loadToday()

		return count >= this.value
	}

	@postConstruct()
	protected setup() {
		this.value = 1000
	}
}
