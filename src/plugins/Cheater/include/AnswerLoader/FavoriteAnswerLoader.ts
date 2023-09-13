import AnswerLoader from '@/plugins/Cheater/modules/AnswerLoader/AnswerLoader.ts'
import { injectable } from 'inversify'
import { AlphabetAnswer } from '@/plugins/Cheater/types'
import QuestionSectionLoader from '@/plugins/Cheater/modules/QuestionSection/QuestionSectionLoader.ts'

@injectable()
export default class FavoriteAnswerLoader extends AnswerLoader {
	readonly id = 'favorite'
	readonly name = '收藏'

	async load() {
		const result = new Map<string, AlphabetAnswer[]>()

		await Promise.all(
			this._sections.map(section => {
				return section.setFavorite(true)
			})
		)

		const sectionsFromCollection =
			await QuestionSectionLoader.fromFavorite()

		this.failedSections.clear()
		for (const section of this._sections) {
			const targetSection = sectionsFromCollection.find(
				target => section.relative_path === target.relative_path
			)

			if (targetSection === undefined) {
				this.failedSections.add(section)
				continue
			}

			result.set(section.relative_path, targetSection.answers)
		}

		await Promise.all(
			this._sections.map(section => {
				return section.setFavorite(false)
			})
		)

		return result
	}
}
