import BackgroundPortMessage from '@/modules/Background/BackgroundPortMessage.ts'
import { injectable } from 'inversify'

@injectable()
export default class FinishAnswer extends BackgroundPortMessage {
	readonly id = 'finish_answer'
	readonly name = '完成答题'
}
