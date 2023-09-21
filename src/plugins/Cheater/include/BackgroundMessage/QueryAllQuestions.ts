import BackgroundMessage from '@/modules/Background/BackgroundMessage.ts'
import { injectable } from 'inversify'
import Database from '@/modules/Base/Database.ts'
import { Question } from '@/types/models'

@injectable()
export default class QueryAllQuestions extends BackgroundMessage<
	{},
	Partial<Question>[]
> {
	readonly id = 'query_all_questions'
	readonly name = '查询所有题目'

	protected callback() {
		return new Database().questions.toArray()
	}
}
