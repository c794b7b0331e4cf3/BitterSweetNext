import Provider from '@/modules/Bootstrap/Provider.ts'
import Client from '@/modules/Base/Client.ts'
import QuestionAnswerStatistic from '@/modules/App/QuestionAnswerStatistic.ts'

export default class AppProvider extends Provider {
	setup() {
		Client.container
			.bind(QuestionAnswerStatistic)
			.toSelf()
			.inSingletonScope()
	}
}
