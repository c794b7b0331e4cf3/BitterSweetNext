import ExternalBackgroundMessage from '@/modules/Background/ExternalBackgroundMessage.ts'
import { injectable } from 'inversify'

@injectable()
export default class StopAutoLearn extends ExternalBackgroundMessage {
	readonly id = 'stop_auto_learn'
	readonly name = '停止自动学习'
}
