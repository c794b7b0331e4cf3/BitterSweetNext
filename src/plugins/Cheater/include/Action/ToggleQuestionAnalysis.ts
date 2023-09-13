import Action from '@/modules/Action/Action.ts'
import QuestionAnalysis from '@/plugins/Cheater/components/QuestionAnalysis.vue'
import { App } from 'vue'
import VueApp from '@/modules/Base/VueApp.ts'
import ApplicationException from '@/exceptions/ApplicationException.ts'
import PluginActionGroup from '@/modules/Action/PluginActionGroup.ts'
import Cheater from '@/plugins/Cheater'
import { injectable } from 'inversify'
import QuestionSectionLoader from '@/plugins/Cheater/modules/QuestionSection/QuestionSectionLoader.ts'
import Client from '@/modules/Base/Client.ts'

@injectable()
export default class ToggleQuestionAnalysis extends Action {
	readonly id = Client.container
		.resolve(Cheater)
		.generateDataKey('toggle_question_analysis')

	readonly name = '切换题目解析'
	readonly group = new PluginActionGroup(Cheater)

	protected _elements = new Set<HTMLElement>()
	protected _instances = new Set<App>()

	callback() {
		if (this._elements.size > 0 || this._instances.size > 0) {
			this._instances.forEach(app => {
				app.unmount()
			})

			this._elements.forEach(element => {
				element.remove()
			})

			this._elements.clear()
			this._instances.clear()
		} else {
			QuestionSectionLoader.fromCurrentDocument().forEach(section => {
				const titleContainer = section.element.querySelector('.sec2')

				if (titleContainer === null) {
					throw new ApplicationException(
						'标题容器获取失败'
					).setLogger(this.logger)
				}

				section.loadAnalysis().then(analysis => {
					const app = new VueApp(QuestionAnalysis, {
						analysis,
						onClose: () => {
							app.destroy()
						}
					})

					app.createNewContainer()
					app.deploy()

					titleContainer.appendChild(app.container)

					this._elements.add(app.container)
					this._instances.add(app.instance)
				})
			})
		}
	}
}
