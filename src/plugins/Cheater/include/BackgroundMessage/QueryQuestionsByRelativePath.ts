import BackgroundMessage from '@/modules/Background/BackgroundMessage.ts'
import Database from '@/modules/Base/Database.ts'
import { injectable } from 'inversify'
import { Question } from '@/types/models'

interface Data {
	relative_paths: string[]
}

@injectable()
export default class QueryQuestionsByRelativePath extends BackgroundMessage<
	Data,
	Partial<Question>[]
> {
	readonly id = 'query_questions_by_relative_path'
	readonly name = '通过相对路径查询题目'

	protected callback(data: Data) {
		return new Database().questions
			.where('relative_path')
			.anyOf(data.relative_paths)
			.toArray()
	}
}
