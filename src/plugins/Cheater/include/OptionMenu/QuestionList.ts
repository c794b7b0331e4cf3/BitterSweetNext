import OptionMenu from '@/modules/Menu/OptionMenu.ts'
import { List } from '@vicons/tabler'
import QuestionListPage from '@/plugins/Cheater/components/QuestionList.vue'
import { injectable } from 'inversify'

@injectable()
export default class QuestionList extends OptionMenu {
	readonly id = 'question_list'
	readonly name = '题库'
	readonly icon = List

	render() {
		return h(QuestionListPage)
	}
}
