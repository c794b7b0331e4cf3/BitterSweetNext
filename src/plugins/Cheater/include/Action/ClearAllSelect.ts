import Action from '@/modules/Action/Action.ts'
import Cheater from '@/plugins/Cheater'
import { injectable } from 'inversify'
import QuestionSectionLoader from '@/plugins/Cheater/modules/QuestionSection/QuestionSectionLoader.ts'
import Client from '@/modules/Base/Client.ts'
import ActionGroup from '@/modules/Action/ActionGroup.ts'

@injectable()
export default class ClearAllSelect extends Action {
	readonly id = Client.container
		.resolve(Cheater)
		.generateDataKey('clear_all_select')

	readonly name = '清除所有选项'
	readonly group = ActionGroup.createUsingPlugin(Cheater)

	callback() {
		QuestionSectionLoader.fromCurrentDocument().forEach(section => {
			section.clearSelect()
		})
	}
}
