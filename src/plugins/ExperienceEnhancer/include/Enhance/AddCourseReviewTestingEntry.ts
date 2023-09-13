import VanillaEnhance from '@/plugins/ExperienceEnhancer/modules/Enhance/VanillaEnhance.ts'
import ApplicationException from '@/exceptions/ApplicationException.ts'
import { injectable } from 'inversify'

@injectable()
export default class AddCourseReviewTestingEntry extends VanillaEnhance {
	readonly id = 'add_course_review_testing_entry'
	readonly name = '添加课程复习型入口'

	readonly matches = ['/testing/index']

	install() {
		if (document.querySelector('.goto_test[href*=fuxi]')) {
			this.logger.info('课程复习型入口已存在')
			return
		}

		const container = document.querySelector('.test_list_box')

		if (container === null) {
			throw new ApplicationException('容器获取失败').setLogger(
				this.logger
			)
		}

		const code = container
			.querySelector('.item1 #a_skill')
			?.getAttribute('href')
			?.split('/')
			.at(-1)

		if (code === null) {
			throw new ApplicationException('ID 获取失败').setLogger(this.logger)
		}

		const element = document.createElement('div')

		element.classList.add('test_list', 'item2')
		element.innerHTML = `<span class='test_list_img class_test_img'></span><span class='test_list_name'>课程复习型<img src='/testing/resources/V12.0.0.5/images/pc.png' title='按单门课程进行测试' alt='提示'></span><span class='test_list_order'>(自动创建)</span><span class='test_list_go'><a class='courseexam goto_test' href='/testing/unitList/fuxi/${code}'>进入</a></span>`

		container.appendChild(element)
		this._elements.add(element)

		super.install()
	}
}
