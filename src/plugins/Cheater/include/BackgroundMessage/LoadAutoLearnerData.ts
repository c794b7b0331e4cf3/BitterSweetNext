import BackgroundMessage from '@/modules/Background/BackgroundMessage.ts'
import Client from '@/modules/Base/Client.ts'
import AutoLearner from '@/plugins/Cheater/modules/AutoLearn/AutoLearner.ts'
import { injectable } from 'inversify'
import AutoLearnSource from '@/plugins/Cheater/modules/AutoLearn/AutoLearnSource.ts'
import AutoLearnSourceOrder from '@/plugins/Cheater/modules/AutoLearn/AutoLearnSourceOrder.ts'
import AutoLearnTarget from '@/plugins/Cheater/modules/AutoLearn/AutoLearnTarget.ts'
import { Account } from '@/plugins/AccountSwitcher/types'

interface Data {
	attempts: number
	loginFailedCount: number
	source: InstanceType<typeof AutoLearnSource>
	order: InstanceType<typeof AutoLearnSourceOrder>
	target: InstanceType<typeof AutoLearnTarget>
	account: Account
}

@injectable()
export default class LoadAutoLearnerData extends BackgroundMessage<
	{},
	Data | undefined
> {
	readonly id = 'load_auto_learner_data'
	readonly name = '获取自动刷题数据'

	protected callback() {
		if (!Client.container.isBound(AutoLearner)) {
			return
		}

		const learner = Client.container.resolve(AutoLearner)

		return {
			attempts: learner.attempts,
			loginFailedCount: learner.loginFailedCount,
			source: learner.source,
			order: learner.order,
			target: learner.target,
			account: learner.account
		}
	}
}
