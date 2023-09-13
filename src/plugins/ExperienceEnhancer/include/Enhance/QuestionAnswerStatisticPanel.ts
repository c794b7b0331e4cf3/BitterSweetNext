import VueEnhance from '@/plugins/ExperienceEnhancer/modules/Enhance/VueEnhance.ts'
import Storage from '@/modules/Base/Storage.ts'
import { useDraggable } from '@vueuse/core'
import Wrapper from '@/components/Shared/Wrapper.vue'
import QuestionAnswerStatisticPanelComponent from '@/plugins/ExperienceEnhancer/components/QuestionAnswerStatisticPanel.vue'
import QuestionAnswerStatisticPanelSettings from '@/plugins/ExperienceEnhancer/components/QuestionAnswerStatisticPanelSettings.vue'
import VueApp from '@/modules/Base/VueApp.ts'
import Reference from '@/modules/Helper/Reference.ts'
import { injectable, postConstruct } from 'inversify'
import { Ref } from 'vue'

@injectable()
export default class QuestionAnswerStatisticPanel extends VueEnhance {
	readonly id = 'question_answer_statistic_panel'
	readonly name = '答题统计面板'
	readonly excludes = ['/testing/login']

	protected _x!: Ref<number>

	get x() {
		return this._x
	}

	protected _y!: Ref<number>

	get y() {
		return this._y
	}

	protected _lock!: Ref<boolean>

	get lock() {
		return this._lock
	}

	renderOption() {
		return h(QuestionAnswerStatisticPanelSettings, {
			instance: this
		})
	}

	install() {
		const app = new VueApp({
			render: () =>
				h(Wrapper, null, [
					h(QuestionAnswerStatisticPanelComponent, { instance: this })
				])
		})

		app.createNewContainer()
		app.container.classList.add('fixed')

		const { x, y, style } = useDraggable(app.container, {
			onStart: () => {
				if (toValue(this._lock)) {
					return false
				}
			},
			initialValue: {
				x: toValue(this._x),
				y: toValue(this._y)
			}
		})

		Reference.bind(toRef(this, 'x'), x).forEach(stopWatch => {
			this._watchers.add(stopWatch)
		})

		Reference.bind(toRef(this, 'y'), y).forEach(stopWatch => {
			this._watchers.add(stopWatch)
		})

		this._watchers.add(
			watch(
				style,
				style => {
					app.container.setAttribute('style', style)
				},
				{
					immediate: true
				}
			)
		)

		app.deployToDocument()

		this._elements.add(app.container)
		this._instances.add(app.instance)

		super.install()
	}

	@postConstruct()
	protected setup() {
		super.setup()
		this._x = Storage.sync.ref(this.generateDataKey('x'), 0)
		this._y = Storage.sync.ref(this.generateDataKey('y'), 0)
		this._lock = Storage.sync.ref(this.generateDataKey('lock'), false)
	}
}
