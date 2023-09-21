import axios from 'axios'
import User from '@/modules/App/User.ts'
import Error from '@/modules/Helper/Error.ts'
import Url from '@/modules/Helper/Url.ts'
import Client from '@/modules/Base/Client.ts'
import Cheater from '@/plugins/Cheater'
import ApplicationException from '@/exceptions/ApplicationException.ts'
import { AlphabetAnswer } from '@/plugins/Cheater/types'
import RecordQuestion from '@/plugins/Cheater/include/BackgroundMessage/RecordQuestion.ts'
import { DefaultCatch } from 'catch-decorator-ts'

export default class QuestionSection {
	constructor(readonly element: HTMLElement) {
		if (!element.classList.contains('sec')) {
			throw new ApplicationException('无效的元素').setLogger(this.logger)
		}

		this.record()
	}

	get logger() {
		return Client.container.get(Cheater).logger.getSubLogger({
			name: '题目'
		})
	}

	get options() {
		const map = new Map<string, string>()
		const list: HTMLElement | null =
			this.element.querySelector<HTMLElement>('ul')

		if (list === null) {
			throw new ApplicationException('选项列表获取失败').setLogger(
				this.logger
			)
		}

		list.querySelectorAll<HTMLElement>('li').forEach(item => {
			const key = item
				.querySelector<HTMLElement>('span')
				?.innerText.split('')[0]
				.trim()

			const value = item.querySelector('a')?.innerText.trim()

			if (!key || !value) {
				throw new ApplicationException('选项获取失败').setLogger(
					this.logger
				)
			}

			map.set(key, value)
		})

		return map
	}

	get psqID() {
		const id = this.element
			.querySelector<HTMLElement>('.sec3 dd')
			?.getAttribute('data')
			?.split(',')[3]

		if (id === undefined) {
			throw new ApplicationException('psqID 获取失败').setLogger(
				this.logger
			)
		}

		return parseInt(id)
	}

	get id() {
		const result =
			this.element
				.querySelector<HTMLElement>('.sec3 dd')
				?.getAttribute('data')
				?.split(',')[2] ??
			this.element
				.querySelector<HTMLElement>('.sec4')
				?.getAttribute('data')
				?.split(',')[1] ??
			this.element
				.querySelector<HTMLElement>('.sec6')
				?.getAttribute('data')
				?.split(',')[1]

		if (result === undefined) {
			throw new ApplicationException('ID 获取失败').setLogger(this.logger)
		}

		return parseInt(result)
	}

	get index() {
		return parseInt(
			this.element.querySelector<HTMLElement>('.img1')?.innerText ?? ''
		)
	}

	get title() {
		return this.element.querySelector('img')
	}

	get relative_path() {
		const src = this.element
			.querySelector<HTMLImageElement>('.sec2.grays img')
			?.getAttribute('src')

		if (src === undefined || src === null) {
			throw new ApplicationException('图片地址获取失败').setLogger(
				this.logger
			)
		}

		const url = new URL(src)
		const relativePath = url.searchParams.get('relativePath')

		if (relativePath) {
			const relativePathParts = relativePath.split('/').splice(0, 2)
			const imageType = url.searchParams.get('imageType')

			if (imageType === null) {
				throw new ApplicationException('图片类型获取失败').setLogger(
					this.logger
				)
			}

			if (parseInt(imageType) === 2) {
				relativePathParts[1] = (
					parseInt(relativePathParts[1]) -
					Client.container.get(User).id
				).toString()
			}

			return relativePathParts.join('/')
		}

		throw new ApplicationException('图片相对路径获取失败').setLogger(
			this.logger
		)
	}

	get answers() {
		const answers = this.element
			.querySelector<HTMLElement>('.report em')
			?.innerText.trim()
			.split(',')
			.map(char => {
				return char.toUpperCase()
			})

		if (answers === undefined) {
			throw new ApplicationException('答案获取失败').setLogger(
				this.logger
			)
		}

		return answers as AlphabetAnswer[]
	}

	@DefaultCatch(Error.handle)
	async record() {
		const lastId = this.relative_path?.split('/')?.at(-1)

		if (!lastId) {
			throw new ApplicationException('相对路径 ID 获取失败')
		}

		await Client.container.get(RecordQuestion).send({
			question_id: this.id,
			relative_path: this.relative_path,
			options: (() => {
				try {
					return Object.fromEntries(this.options.entries())
				} catch (e) {
					Error.handle(e)
					return {}
				}
			})(),
			answers: (() => {
				try {
					return this.answers
				} catch (e) {
					Error.handle(e)
					return []
				}
			})()
		})
	}

	clearSelect() {
		this.element
			.querySelectorAll<HTMLElement>('ul :checked')
			.forEach(element => {
				element.click()
			})
	}

	async setFavorite(state: boolean, tags: string[] = []) {
		const params = new URLSearchParams()
		params.append('defaultCollection', '')

		params.append(
			'collectionLabel',
			tags
				.map(tag => {
					return encodeURIComponent(tag)
				})
				.join(',')
		)

		params.append('isCollect', state.toString())

		const response = await axios.post<{
			result: boolean
		}>(
			Url.generateUsingCurrentDomain(
				`/testing/collection/label/${this.id}`
			),
			params,
			{
				withCredentials: true,
				headers: {
					'Content-type': 'application/x-www-form-urlencoded'
				}
			}
		)

		return response.data.result
	}

	async loadAnalysis() {
		const response = await axios.get<
			{
				content: string
			}[]
		>(
			Url.generateUsingCurrentDomain(
				`/testing/questionAnalysis/${this.id}`
			),
			{
				withCredentials: true
			}
		)

		return response.data.map(item => {
			return item.content
		})
	}
}
