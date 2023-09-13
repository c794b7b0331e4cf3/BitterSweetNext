import BackgroundMessage from '@/modules/Background/BackgroundMessage.ts'
import AutoLearner from '@/plugins/Cheater/modules/AutoLearn/AutoLearner.ts'
import Client from '@/modules/Base/Client.ts'
import { injectable } from 'inversify'
import AccountSwitcher from '@/plugins/AccountSwitcher'
import AutoLearnSourceRegistry from '@/plugins/Cheater/modules/Registry/AutoLearnSourceRegistry.ts'
import AutoLearnSourceOrderRegistry from '@/plugins/Cheater/modules/Registry/AutoLearnSourceOrderRegistry.ts'
import AutoLearnTargetRegistry from '@/plugins/Cheater/modules/Registry/AutoLearnTargetRegistry.ts'
import ApplicationException from '@/exceptions/ApplicationException.ts'

interface Data {
	account: string
	source: string
	order: string
	target: string
}

@injectable()
export default class StartAutoLearn extends BackgroundMessage<Data> {
	readonly id = 'start_auto_learn'
	readonly name = '开始自动刷题'

	protected async callback(data: Data) {
		const account = toRaw(
			toValue(Client.container.resolve(AccountSwitcher).accounts).find(
				account => data.account === account.name
			)
		)

		if (account === undefined) {
			throw new ApplicationException(
				`账号 ${data.account} 不存在`
			).setLogger(this.logger)
		}

		const source = toRaw(
			Client.container
				.resolve(AutoLearnSourceRegistry)
				.tryFind(data.source)
		)
		const order = toRaw(
			Client.container
				.resolve(AutoLearnSourceOrderRegistry)
				.tryFind(data.order)
		)
		const target = toRaw(
			Client.container
				.resolve(AutoLearnTargetRegistry)
				.tryFind(data.target)
		)

		const instance = new AutoLearner(account, source, order, target)
		Client.container.bind(AutoLearner).toConstantValue(instance)

		instance.setup()
		await instance.start()
	}
}
