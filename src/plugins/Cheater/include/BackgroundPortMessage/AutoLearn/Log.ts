import BackgroundPortMessage from '@/modules/Background/BackgroundPortMessage.ts'
import { injectable } from 'inversify'

@injectable()
export default class Log extends BackgroundPortMessage<{
	message: string
}> {
	readonly id = 'log'
	readonly name = '日志'
}
