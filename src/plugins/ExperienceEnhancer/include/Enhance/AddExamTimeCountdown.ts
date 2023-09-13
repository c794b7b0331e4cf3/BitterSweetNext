import VueEnhance from '@/plugins/ExperienceEnhancer/modules/Enhance/VueEnhance.ts'
import Storage from '@/modules/Base/Storage.ts'
import ExamTimeCountdownSettings from '@/plugins/ExperienceEnhancer/components/ExamTimeCountdownSettings.vue'
import ExamTimeCountdown from '@/plugins/ExperienceEnhancer/components/ExamTimeCountdown.vue'
import { parse } from 'date-fns'
import VueApp from '@/modules/Base/VueApp.ts'
import ApplicationException from '@/exceptions/ApplicationException.ts'
import { injectable, postConstruct } from 'inversify'
import { Ref } from 'vue'

@injectable()
export default class AddExamTimeCountdown extends VueEnhance {
	readonly id = 'add_exam_time_countdown'
	readonly name = '添加考试时间倒计时'
	readonly matches = ['/testing/classExam']

	protected _format_before!: Ref<string>

	get format_before() {
		return this._format_before
	}

	protected _format_after!: Ref<string>

	get format_after() {
		return this._format_after
	}

	renderOption() {
		return h(ExamTimeCountdownSettings, {
			instance: this
		})
	}

	install() {
		document.querySelectorAll<HTMLElement>('.sec2').forEach(element => {
			const title = element.querySelector<HTMLElement>('.lf-font p')
			const [startTime, finishTime] =
				element.querySelectorAll<HTMLElement>('.examTimeUnidied')

			if (!title || !startTime || !finishTime) {
				throw new ApplicationException('时间获取失败').setLogger(
					this.logger
				)
			}

			const format = 'yyyy年M月d日 HH:mm:ss'
			const now = new Date()

			const app = new VueApp({
				render: () =>
					h(ExamTimeCountdown, {
						format_before: toValue(this._format_before),
						format_after: toValue(this._format_after),
						start_time: parse(startTime.innerText, format, now),
						finish_time: parse(finishTime.innerText, format, now)
					})
			})

			app.createNewContainer()
			app.container.classList.add('inline-block', 'ml-1')
			app.deploy()

			this._instances.add(app.instance)
			title.appendChild(app.container)
		})

		super.install()
	}

	@postConstruct()
	protected setup() {
		super.setup()
		this._format_before = Storage.sync.ref(
			this.generateDataKey('format_before'),
			'$0h24:$0m60:$0s60 后开考'
		)
		this._format_after = Storage.sync.ref(
			this.generateDataKey('format_after'),
			'$0h24:$0m60:$0s60 后结束'
		)
	}
}
