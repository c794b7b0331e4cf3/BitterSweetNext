import BackgroundPort from '@/modules/Background/BackgroundPort.ts'
import { injectable } from 'inversify'

@injectable()
export default class AutoLearn extends BackgroundPort {
	readonly id = 'auto_learn'
	readonly name = '自动刷题'
}
