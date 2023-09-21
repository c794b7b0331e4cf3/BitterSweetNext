import BackgroundMessage from '@/modules/Background/BackgroundMessage.ts'
import Database from '@/modules/Base/Database.ts'
import ApplicationException from '@/exceptions/ApplicationException.ts'
import { injectable } from 'inversify'
import { Question } from '@/types/models'

type Data = Partial<Question>

@injectable()
export default class RecordQuestion extends BackgroundMessage<Data> {
	readonly id = 'record_question'
	readonly name = '记录题目'

	protected async callback(data: Data) {
		const DB = new Database()

		if (data.relative_path === undefined) {
			throw new ApplicationException('相对路径获取失败').setLogger(
				this.logger
			)
		}

		const query = DB.questions
			.where('question_id')
			.equals(this.id)
			.or('relative_path')
			.equals(data.relative_path)

		const count = await query.count()

		if (count <= 0) {
			await DB.questions.put(data)
		} else {
			const question = await query.first()

			if (question === undefined) {
				throw new ApplicationException('题目获取失败').setLogger(
					this.logger
				)
			}

			DB.questions.update(question.id!, {
				options: question.options ?? data.options,
				answers:
					question.answers === undefined ||
					question.answers.length <= 0
						? data.answers
						: question.answers
			})
		}
	}
}
