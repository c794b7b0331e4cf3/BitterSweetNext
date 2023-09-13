import AutoLearnSource from '@/plugins/Cheater/modules/AutoLearn/AutoLearnSource.ts'
import Testing from '@/plugins/Cheater/modules/App/Testing.ts'
import { injectable } from 'inversify'

@injectable()
export default class CourseReview extends AutoLearnSource {
	readonly id = 'course_review'
	readonly name = '课程复习型'

	async get() {
		const list = await Testing.fetchCourseReview()

		return list.map(code => {
			return `/testing/exam/random/fuxiAuto/${code}`
		})
	}
}
