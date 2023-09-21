import AutoLearnSource from '@/plugins/Cheater/modules/AutoLearn/AutoLearnSource.ts'
import Testing from '@/plugins/Cheater/modules/App/Testing.ts'
import { injectable } from 'inversify'

@injectable()
export default class CourseReview extends AutoLearnSource {
	readonly id = 'course_review'
	readonly name = '课程复习型'

	readonly cache = new Set<string>()

	async get() {
		if (this.cache.size > 0) {
			return Array.from(this.cache)
		}

		return await Testing.fetchCourseReview()
			.then(items => {
				return items.map(code => {
					return `/testing/exam/random/fuxiAuto/${code}`
				})
			})
			.then(items => {
				items.forEach(item => {
					this.cache.add(item)
				})

				return items
			})
	}
}
