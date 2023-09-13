import Action from '@/modules/Action/Action.ts'
import Client from '@/modules/Base/Client.ts'
import Cheater from '@/plugins/Cheater'
import Api from '@/modules/Helper/Api.ts'
import { toValue } from '@vueuse/core'
import PluginActionGroup from '@/modules/Action/PluginActionGroup.ts'
import { injectable } from 'inversify'
import QuestionSectionLoader from '@/plugins/Cheater/modules/QuestionSection/QuestionSectionLoader.ts'
import ApplicationException from '@/exceptions/ApplicationException.ts'
import { DefaultCatch } from 'catch-decorator-ts'
import Error from '@/modules/Helper/Error.ts'

@injectable()
export default class UnCollectAllQuestions extends Action {
	readonly id = Client.container
		.resolve(Cheater)
		.generateDataKey('un_collect_all_questions')

	readonly name = '取消收藏所有题目'
	readonly group = new PluginActionGroup(Cheater)

	@DefaultCatch(Error.handle)
	async callback() {
		if (Client.runtime !== 'content_script') {
			throw new ApplicationException('不支持当前环境运行')
				.setLogger(this.logger)
				.shouldReport()
		}

		const instance = Client.container.resolve(Cheater)

		if (!toValue(instance.silent)) {
			Api.use(({ $loadingBar }) => {
				$loadingBar.start()
			})
		}

		const sections = await QuestionSectionLoader.fromFavorite()

		await Promise.all(
			sections.map(section => {
				return section.setFavorite(false)
			})
		)

		if (!toValue(instance.silent)) {
			Api.use(({ $loadingBar }) => {
				$loadingBar.finish()
			})
		}
	}
}
