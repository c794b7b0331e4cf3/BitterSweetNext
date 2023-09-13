import Action from '@/modules/Action/Action.ts'
import Api from '@/modules/Helper/Api.ts'
import Client from '@/modules/Base/Client.ts'
import Cheater from '@/plugins/Cheater'
import PluginActionGroup from '@/modules/Action/PluginActionGroup.ts'
import { injectable } from 'inversify'
import QuestionSectionLoader from '@/plugins/Cheater/modules/QuestionSection/QuestionSectionLoader.ts'

@injectable()
export default class RecordAllQuestion extends Action {
	readonly id = Client.container
		.resolve(Cheater)
		.generateDataKey('record_all_question')

	readonly name = '记录所有题目'
	readonly group = new PluginActionGroup(Cheater)

	async callback() {
		for (const section of QuestionSectionLoader.fromCurrentDocument()) {
			await section.record()
		}

		if (!Client.container.resolve(Cheater).silent.value) {
			Api.use(({ $message }) => {
				$message.success('记录成功!')
			})
		}
	}
}
