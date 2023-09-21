import axios from 'axios'
import Url from '@/modules/Helper/Url.ts'
import ApplicationException from '@/exceptions/ApplicationException.ts'
import User from '@/modules/App/User.ts'
import Client from '@/modules/Base/Client.ts'
import Cheater from '@/plugins/Cheater'

export default class Testing {
	static get logger() {
		return Client.container.get(Cheater).logger.getSubLogger({
			name: '测试'
		})
	}

	static async fetchSimulationTesting() {
		const home = await this.fetchHome()

		return (
			home.data
				.querySelector('#testDialogData')
				?.getAttribute('data')
				?.split('/')
				?.at(-1) ?? null
		)
	}

	static async fetchCourseReview() {
		const result: number[] = []

		const home = await this.fetchHome()
		const link =
			home.data
				.querySelector('.courseexam:NOT(#a_skill)')
				?.getAttribute('href') ??
			`/testing/unitList/fuxi/${Client.container.get(User).outlineID}`

		const list = await axios.get<HTMLElement>(
			Url.generateUsingCurrentDomain(link),
			{
				responseType: 'document',
				withCredentials: true
			}
		)

		for (const section of list.data.querySelectorAll('.box1 li')) {
			const code = parseInt(
				section
					.querySelector('#unitexam')!
					.getAttribute('href')!
					.split('(')[1]
					.split(')')[0]
			)

			if (!code) {
				continue
			}

			result.push(code)
		}

		return result
	}

	static async fetchSkillList() {
		const result: [percent: number, code: number, id: number][] = []

		const home = await this.fetchHome()
		const link =
			home.data.querySelector('#a_skill')?.getAttribute('href') ??
			`/testing/skillList/jineng/${Client.container.get(User).outlineID}`

		const list = await axios.get<HTMLElement>(
			Url.generateUsingCurrentDomain(link),
			{
				responseType: 'document',
				withCredentials: true
			}
		)

		const sections = Array.from(
			list.data.querySelectorAll<HTMLElement>('.box1 .new-style')
		)

		for (const section of sections) {
			if (!section.querySelector('.showPercent')) {
				continue
			}

			const buttonEl = section.querySelector('#unitexam')

			if (buttonEl === null) {
				throw new ApplicationException('进入测试按钮不存在').setLogger(
					this.logger
				)
			}

			const href = buttonEl.getAttribute('href')

			if (href === null) {
				throw new ApplicationException(
					'进入测试代码获取失败'
				).setLogger(this.logger)
			}

			const [percent, code, id] = href
				.split('(')[1]
				.split(')')[0]
				.split(',')
				.map(Number)

			result.push([percent, code, id])
		}

		return result
	}

	static async fetchHome() {
		return await axios.get<HTMLElement>(
			Url.generateUsingCurrentDomain('/testing/index'),
			{
				responseType: 'document',
				withCredentials: true
			}
		)
	}
}
