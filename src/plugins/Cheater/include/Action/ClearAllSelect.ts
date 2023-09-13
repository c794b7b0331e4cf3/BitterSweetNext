import Action from '@/modules/Action/Action.ts'
import Cheater from '@/plugins/Cheater'
import PluginActionGroup from '@/modules/Action/PluginActionGroup.ts'
import { injectable } from 'inversify'
import QuestionSectionLoader from '@/plugins/Cheater/modules/QuestionSection/QuestionSectionLoader.ts'
import Client from '@/modules/Base/Client.ts'

@injectable()
export default class ClearAllSelect extends Action {
	readonly id = Client.container
		.resolve(Cheater)
		.generateDataKey('clear_all_select')

	readonly name = '清除所有选项'
	readonly group = new PluginActionGroup(Cheater)

	callback() {
		QuestionSectionLoader.fromCurrentDocument().forEach(section => {
			section.clearSelect()
		})
	}
}
