import Enhance from '@/plugins/ExperienceEnhancer/modules/Enhance/Enhance.ts'
import Cheater from '@/plugins/Cheater'
import {
	ContextMenuGroup,
	ContextMenuItem
} from '@/modules/ContextMenu/ContextMenu.ts'
import ContextMenu from '@/components/Shared/ContextMenu.vue'
import ToggleQuestionAnalysis from '@/plugins/Cheater/include/Action/ToggleQuestionAnalysis'
import VueApp from '@/modules/Base/VueApp.ts'
import Client from '@/modules/Base/Client.ts'
import ApplicationException from '@/exceptions/ApplicationException.ts'
import RecordAllQuestion from '@/plugins/Cheater/include/Action/RecordAllQuestion.ts'
import { injectable } from 'inversify'
import AnswerLoaderRegistry from '@/plugins/Cheater/modules/Registry/AnswerLoaderRegistry.ts'
import QuestionSectionLoader from '@/plugins/Cheater/modules/QuestionSection/QuestionSectionLoader.ts'
import AnswerAllAction from '@/plugins/Cheater/modules/Action/AnswerAllAction.ts'

@injectable()
export default class TitleContextMenu extends Enhance {
	readonly id: string
	readonly name: string
	readonly matches = ['/testing/exam', '/testing/unified/exam']

	constructor() {
		super()

		const cheater = Client.container.resolve(Cheater)
		this.id = cheater.generateDataKey('enhance.title_context_menu')
		this.name = `[${cheater.name}] 标题右键菜单`
	}

	get element() {
		const selector = '.sub-top'
		const element = document.querySelector<HTMLElement>(selector)

		if (element === null) {
			throw new ApplicationException(
				`${selector} 元素获取失败`
			).setLogger(this.logger)
		}

		return element
	}

	callback(event: MouseEvent) {
		event.preventDefault()
		event.stopPropagation()
		event.stopImmediatePropagation()

		const sections = QuestionSectionLoader.fromCurrentDocument()

		const app = new VueApp(ContextMenu, {
			x: event.x,
			y: event.y,
			items: [
				new ContextMenuItem('切换题目解析', () => {
					Client.container.resolve(ToggleQuestionAnalysis).callback()
				}),
				new ContextMenuItem('记录所有题目', () => {
					Client.container.resolve(RecordAllQuestion).callback()
				}),
				new ContextMenuGroup(
					'自动答所有题',
					Client.container
						.resolve(AnswerLoaderRegistry)
						.toArray()
						.map(answerLoader => {
							return new ContextMenuItem(
								`使用 ${answerLoader.name}`,
								async () => {
									await new AnswerAllAction(
										answerLoader
									).callback()
								}
							)
						})
				),
				new ContextMenuItem('清除所有选择', () => {
					sections.forEach(section => {
						section.clearSelect()
					})
				})
			],
			onDestroy: () => {
				app.destroy()
			}
		})

		app.deployToDocument()
	}

	install() {
		this.element.addEventListener('contextmenu', this.callback)
		super.install()
	}

	uninstall() {
		this.element.removeEventListener('contextmenu', this.callback)
		super.uninstall()
	}
}
