import Action from '@/modules/Action/Action.ts'
import Cheater from '@/plugins/Cheater'
import AnswerLoader from '@/plugins/Cheater/modules/AnswerLoader/AnswerLoader.ts'
import QuestionSectionLoader from '@/plugins/Cheater/modules/QuestionSection/QuestionSectionLoader.ts'
import ActionGroup from '@/modules/Action/ActionGroup.ts'

export default class AnswerAllAction extends Action {
	readonly id
	readonly name
	readonly group = ActionGroup.createUsingPlugin(Cheater)

	constructor(
		protected readonly _instance: InstanceType<typeof AnswerLoader>
	) {
		super()

		this.id = this._instance.generateDataKey('answer_all')
		this.name = `[自动答所有题] 使用 ${this._instance.name}`
	}

	async callback() {
		this._instance.sections = QuestionSectionLoader.fromCurrentDocument()
		await this._instance.autoAnswer()
	}
}
