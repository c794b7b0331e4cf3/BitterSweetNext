import AnswerLoader from '@/plugins/Cheater/modules/AnswerLoader/AnswerLoader.ts'
import { injectable } from 'inversify'
import { AlphabetAnswer } from '@/plugins/Cheater/types'
import Client from '@/modules/Base/Client.ts'
import QueryQuestionsByRelativePath from '@/plugins/Cheater/include/BackgroundMessage/QueryQuestionsByRelativePath.ts'

@injectable()
export default class DatabaseAnswerLoader extends AnswerLoader {
	readonly id = 'database'
	readonly name = '数据库'

	async load() {
		const result = new Map<string, AlphabetAnswer[]>()

		const questions = await Client.container
			.resolve(QueryQuestionsByRelativePath)
			.send({
				relative_paths: this._sections.map(
					section => section.relative_path
				)
			})

		this.failedSections.clear()
		for (const section of this._sections) {
			const question = questions.find(
				question => section.relative_path === question.relative_path
			)

			if (
				question === undefined ||
				question.answers === undefined ||
				question.answers.length <= 0
			) {
				this.failedSections.add(section)
				continue
			}

			if (question.answers.length > 0) {
				result.set(
					section.relative_path,
					<AlphabetAnswer[]>question.answers
				)
			}
		}

		return result
	}
}
