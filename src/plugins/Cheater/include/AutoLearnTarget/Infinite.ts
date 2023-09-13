import AutoLearnTarget from '@/plugins/Cheater/modules/AutoLearn/AutoLearnTarget.ts'
import { injectable } from 'inversify'

@injectable()
export default class Infinite extends AutoLearnTarget {
	readonly id = 'infinite'
	readonly name = '无限'
	readonly needValue = false

	async check() {
		return false
	}
}
