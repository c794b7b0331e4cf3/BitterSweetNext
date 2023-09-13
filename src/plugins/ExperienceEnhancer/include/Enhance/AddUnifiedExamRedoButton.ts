import VanillaEnhance from '@/plugins/ExperienceEnhancer/modules/Enhance/VanillaEnhance.ts'
import { injectable } from 'inversify'

@injectable()
export default class AddUnifiedExamRedoButton extends VanillaEnhance {
	readonly id = 'add_unified_exam_redo_button'
	readonly name = '为统一测试添加重做按钮'

	readonly matches = ['/testing/history/classExam']

	install() {
		document.querySelectorAll<HTMLElement>('.sec2').forEach(section => {
			const button = document.createElement('a')
			const paperId = section
				.querySelector('.sec3')
				?.getAttribute('href')
				?.split('/')
				.at(-2)

			if (!paperId) {
				return false
			}

			button.innerText = '再做一遍'
			button.href = '/testing/exam/againPaper/' + paperId
			button.classList.add('sec3')

			section.appendChild(button)
			this._elements.add(button)
		})

		super.install()
	}
}
