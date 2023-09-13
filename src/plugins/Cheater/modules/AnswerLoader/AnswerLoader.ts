import QuestionSection from '@/plugins/Cheater/modules/QuestionSection/QuestionSection.ts'
import { convertAlphabetAnswerToNumber } from '@/plugins/Cheater/core/utils'
import Client from '@/modules/Base/Client.ts'
import Cheater from '@/plugins/Cheater'
import { injectable } from 'inversify'
import Api from '@/modules/Helper/Api.ts'
import { AlphabetAnswer } from '@/plugins/Cheater/types'
import QuestionSectionLoader from '@/plugins/Cheater/modules/QuestionSection/QuestionSectionLoader.ts'

@injectable()
export default abstract class AnswerLoader {
	abstract readonly id: string
	abstract readonly name: string

	readonly failedSections = new Set<QuestionSection>()
	protected _sections: QuestionSection[] = []

	set sections(items: QuestionSection[]) {
		this._sections = items
	}

	get logger() {
		return Client.container
			.resolve(Cheater)
			.logger.getSubLogger({
				name: '答案加载器'
			})
			.getSubLogger({
				name: this.name
			})
	}

	generateDataKey(name: string) {
		return Client.container
			.resolve(Cheater)
			.generateDataKey(`answer_loader.${this.id}.${name}`)
	}

	async autoAnswer() {
		const instance = Client.container.resolve(Cheater)

		if (!toValue(instance.silent)) {
			Api.use(({ $loadingBar }) => {
				$loadingBar.start()
			})
		}

		const answersMap = await this.load()

		QuestionSectionLoader.fromCurrentDocument().forEach(section => {
			if (answersMap.has(section.relative_path)) {
				section.clearSelect()
				convertAlphabetAnswerToNumber(
					answersMap.get(section.relative_path)!
				).forEach(index => {
					Array.from(
						section.element.querySelectorAll<HTMLElement>('ul li')
					)[index].click()
				})
			}
		})

		if (!toValue(instance.silent)) {
			Api.use(({ $loadingBar }) => {
				$loadingBar.finish()
			})
		}
	}

	abstract load(): Promise<Map<string, AlphabetAnswer[]>>
}
