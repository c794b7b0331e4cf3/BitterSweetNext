import Enhance from '@/plugins/ExperienceEnhancer/modules/Enhance/Enhance.ts'
import ContextMenu from '@/components/Shared/ContextMenu.vue'
import {
	ContextMenuGroup,
	ContextMenuItem
} from '@/modules/ContextMenu/ContextMenu.ts'
import QuestionSection from '@/plugins/Cheater/modules/QuestionSection/QuestionSection.ts'
import Api from '@/modules/Helper/Api.ts'
import Client from '@/modules/Base/Client.ts'
import Cheater from '@/plugins/Cheater'
import { injectable } from 'inversify'
import QuestionAnalysisList from '@/plugins/Cheater/components/QuestionAnalysisList.vue'
import AnswerLoaderRegistry from '@/plugins/Cheater/modules/Registry/AnswerLoaderRegistry.ts'
import QuestionSectionLoader from '@/plugins/Cheater/modules/QuestionSection/QuestionSectionLoader.ts'

const callbackMap = new Map<HTMLElement, (e: MouseEvent) => void>()

@injectable()
export default class QuestionContextMenu extends Enhance {
	readonly id: string
	readonly name: string
	readonly matches = ['/testing/exam', '/testing/unified/exam']

	protected _sections!: QuestionSection[]

	constructor() {
		super()

		const cheater = Client.container.resolve(Cheater)
		this.id = cheater.generateDataKey(`enhance.question_context_menu`)
		this.name = `[${cheater.name}] 题目右键菜单`
	}

	callback(event: MouseEvent, section: QuestionSection) {
		event.preventDefault()
		event.stopPropagation()
		event.stopImmediatePropagation()

		const container = document.createElement('div')
		const instance = createApp(ContextMenu, {
			x: event.x,
			y: event.y,
			items: [
				new ContextMenuItem('查看解析', () => {
					section.loadAnalysis().then(analysis => {
						Api.use(({ $dialog }) => {
							$dialog.create({
								showIcon: false,
								title: '解析',
								content: () => {
									return h(QuestionAnalysisList, { analysis })
								}
							})
						})
					})
				}),
				new ContextMenuItem('记录题目', async () => {
					await section.record()
				}),
				new ContextMenuGroup(
					'自动答题',
					Client.container
						.resolve(AnswerLoaderRegistry)
						.toArray()
						.map(answerLoader => {
							return new ContextMenuItem(
								`使用 ${answerLoader.name}`,
								() => {
									answerLoader.sections = [section]
									answerLoader.autoAnswer()
								}
							)
						})
				),
				new ContextMenuItem('清除选择', () => {
					section.clearSelect()
				})
			],
			onDestroy: () => {
				instance.unmount()
				container.remove()
			}
		})

		instance.use(Client.pinia)
		instance.mount(container)

		document.body.appendChild(container)
	}

	install() {
		this._sections ??= QuestionSectionLoader.fromCurrentDocument()

		this._sections.forEach(section => {
			const callback = (e: MouseEvent) => {
				this.callback(e, section)
			}

			section.element.addEventListener('contextmenu', callback)
			callbackMap.set(section.element, callback)
		})

		super.install()
	}

	uninstall() {
		this._sections.forEach(section => {
			if (callbackMap.has(section.element)) {
				section.element.removeEventListener(
					'contextmenu',
					callbackMap.get(section.element)!
				)
			}
		})

		super.uninstall()
	}
}
