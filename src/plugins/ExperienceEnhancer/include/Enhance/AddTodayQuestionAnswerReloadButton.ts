import VueEnhance from '@/plugins/ExperienceEnhancer/modules/Enhance/VueEnhance.ts'
import axios from 'axios'
import { NButton, NSpace } from 'naive-ui'
import VueApp from '@/modules/Base/VueApp.ts'
import Url from '@/modules/Helper/Url.ts'
import { injectable } from 'inversify'

@injectable()
export default class AddTodayQuestionAnswerReloadButton extends VueEnhance {
	readonly id = 'add_today_question_answer_reload_button'
	readonly name = '添加今日答题刷新按钮'

	readonly matches = ['/testing/index']
	protected _processing = ref(false)

	install() {
		const app = new VueApp({
			render: () =>
				h(
					NSpace,
					{
						align: 'center',
						class: 'h-full',
						wrapItem: false
					},
					() => [
						h(
							NButton,
							{
								loading: this._processing.value,
								disabled: this._processing.value,
								size: 'tiny',
								onClick: () => this._refresh()
							},
							() => '刷新'
						)
					]
				)
		})

		app.createNewContainer()
		app.container.classList.add(
			'inline-block',
			'float-right',
			'h-full',
			'mr-1'
		)

		app.deploy()

		document
			.querySelector('#dayTest-box')
			?.parentElement?.querySelector('.test_title')
			?.appendChild(app.container)

		this._elements.add(app.container)
		this._instances.add(app.instance)

		super.install()
	}

	protected async _refresh() {
		try {
			this._processing.value = true

			const normalDiv = document.querySelector<HTMLElement>('#normalDiv')
			const nocountDiv =
				document.querySelector<HTMLElement>('#nocountDiv')
			const failureDiv =
				document.querySelector<HTMLElement>('#failureDiv')
			const failureDivLoading =
				document.querySelector<HTMLElement>('#failureDivLoading')

			if (
				!normalDiv ||
				!nocountDiv ||
				!failureDiv ||
				!failureDivLoading
			) {
				this.logger.warn('容器获取失败')
				return
			}

			normalDiv.style.display = 'none'
			nocountDiv.style.display = 'none'
			failureDiv.style.display = 'none'
			failureDivLoading.style.display = 'block'

			try {
				const response = await axios.get<{
					result: boolean
					msg: string
				}>(
					Url.generateUsingCurrentDomain(
						'/testing/loadTodayQuestionCount'
					),
					{
						withCredentials: true
					}
				)

				if (!response.data.result) {
					nocountDiv.style.display = 'block'
				} else {
					const questionCountSpan =
						document.querySelector<HTMLElement>('#questionCount')
					const actualQuestionCountSpan =
						document.querySelector<HTMLElement>(
							'#actualQuestionCount'
						)
					const correctRateSpan =
						document.querySelector<HTMLElement>('#correctRate')

					if (
						!questionCountSpan ||
						!actualQuestionCountSpan ||
						!correctRateSpan
					) {
						this.logger.warn('信息容器获取失败')
						return
					}

					const result = response.data.msg.split(';')
					questionCountSpan.innerText = result[0]
					actualQuestionCountSpan.innerText = result[1]
					correctRateSpan.innerText = result[2] + '%'

					normalDiv.style.display = 'block'
				}
			} catch (e) {
				failureDiv.style.display = 'block'
			} finally {
				failureDivLoading.style.display = 'none'
			}
		} finally {
			this._processing.value = false
		}
	}
}
