import Client from '@/modules/Base/Client.ts'
import Cheater from '@/plugins/Cheater'
import AutoLearnSource from '@/plugins/Cheater/modules/AutoLearn/AutoLearnSource.ts'
import AutoLearnTarget from '@/plugins/Cheater/modules/AutoLearn/AutoLearnTarget.ts'
import DatabaseFallbackFavoriteAnswerLoader from '@/plugins/Cheater/include/AnswerLoader/DatabaseFallbackFavoriteAnswerLoader.ts'
import AutoLearnSourceOrder from '@/plugins/Cheater/modules/AutoLearn/AutoLearnSourceOrder.ts'
import axios from 'axios'
import QuestionSection from '@/plugins/Cheater/modules/QuestionSection/QuestionSection.ts'
import { convertAlphabetAnswerToNumber } from '@/plugins/Cheater/core/utils.ts'
import ApplicationException from '@/exceptions/ApplicationException.ts'
import LoginTask from '@/plugins/AccountSwitcher/modules/LoginTask.ts'
import Error from '@/modules/Helper/Error.ts'
import { Ref } from 'vue'
import Storage from '@/modules/Base/Storage.ts'
import { Account } from '@/plugins/AccountSwitcher/types'
import Url from '@/modules/Helper/Url.ts'
import AutoLearnPort from '@/plugins/Cheater/include/BackgroundPort/AutoLearn.ts'
import Log from '@/plugins/Cheater/include/BackgroundPortMessage/AutoLearn/Log.ts'
import RequireSelect from '@/plugins/Cheater/include/BackgroundPortMessage/AutoLearn/RequireSelect.ts'
import Redirector from '@/plugins/Redirector'
import User from '@/modules/App/User.ts'
import SelectProduct from '@/plugins/Cheater/include/BackgroundMessage/SelectProduct.ts'
import FinishAnswer from '@/plugins/Cheater/include/BackgroundPortMessage/AutoLearn/FinishAnswer.ts'
import StopAutoLearn from '@/plugins/Cheater/include/BackgroundMessage/StopAutoLearn.ts'
import { postConstruct } from 'inversify'
import FakeUser from '@/plugins/Cheater/modules/App/FakeUser.ts'

export default class AutoLearner {
	protected _running = false

	protected _domain!: string
	protected _port!: AutoLearnPort
	protected _stop = false

	constructor(
		protected readonly _account: Account,
		protected readonly _source: InstanceType<typeof AutoLearnSource>,
		protected readonly _order: InstanceType<typeof AutoLearnSourceOrder>,
		protected readonly _target: InstanceType<typeof AutoLearnTarget>
	) {}

	protected _loginFailedCount = 0

	get loginFailedCount() {
		return this._loginFailedCount
	}

	get account() {
		return this._account
	}

	get source() {
		return this._source
	}

	get order() {
		return this._order
	}

	get target() {
		return this._target
	}

	protected _max_login_attempts!: Ref<number>

	get max_login_attempts() {
		return this._max_login_attempts
	}

	protected _attempts = 0

	get attempts() {
		return this._attempts
	}

	get logger() {
		return Client.container.get(Cheater).logger.getSubLogger({
			name: '自动刷题'
		})
	}

	generateDataKey(key: string) {
		return `auto_learner.${key}`
	}

	async start() {
		this._running = true

		await Url.wrapNewCurrentDomain(this._domain, async () => {
			await this._tryLogin()

			const loadResponse = await axios.get<HTMLElement>(
				Url.generateUsingDomain('/testing/index', this._domain),
				{
					responseType: 'document',
					withCredentials: true
				}
			)

			Client.container
				.bind(User)
				.toConstantValue(
					new FakeUser(
						Number(
							loadResponse.data
								.querySelector('.header-nav li a')
								?.getAttribute('href')
								?.split('/')[5]
						),
						Number(
							loadResponse.data
								.querySelector('#a_skill')
								?.getAttribute('href')
								?.match(/\d+/)?.[0]
						),
						Number(
							loadResponse.data
								.querySelector('.accp-c .current')
								?.getAttribute('onclick')
								?.match(/\d+/)?.[0]
						)
					)
				)

			while (true) {
				if (this._stop) {
					break
				}

				try {
					this._attempts++

					this._log('检查状态')
					const finish = await this._target.check()

					if (finish) {
						this._log('目标达成')
						break
					}

					this._log('获取题目来源')
					const sources = await this._source.get()
					const path = this._order.get(sources)

					const page = await axios.get<HTMLElement>(
						Url.generateUsingDomain(path, this._domain),
						{
							responseType: 'document',
							withCredentials: true
						}
					)

					const sections = Array.from(
						page.data.querySelectorAll<HTMLElement>('.sec')
					).map(element => {
						return new QuestionSection(element)
					})

					this._log('获取答案')
					const answerer = Client.container.get(
						DatabaseFallbackFavoriteAnswerLoader
					)

					answerer.sections = sections
					const answerMap = await answerer.load()

					const paperID = page.data
						.querySelector<HTMLElement>('#putIn')
						?.getAttribute('data')!
						?.split('/')
						.at(-1)

					if (paperID === undefined) {
						this._log('测试 ID 获取失败')
						return
					}

					const answerQuestionIds: number[] = []
					const data = new URLSearchParams()

					for (const section of sections) {
						if (!answerMap.has(section.relative_path)) {
							continue
						}

						const answer = answerMap.get(section.relative_path)!

						answerQuestionIds.push(section.id)
						data.append('psqId', section.psqID.toString())

						data.append(
							'uAnswers',
							convertAlphabetAnswerToNumber(answer).join(',')
						)

						data.append('time', '0')
					}

					const questionIds = answerQuestionIds.join(',')

					this._log('提交答案')
					await axios.post(
						Url.generateUsingDomain(
							`/testing/question/answer/${paperID}/${questionIds}`,
							this._domain
						),
						data,
						{
							withCredentials: true
						}
					)

					this._log('提交试卷')
					await axios.get(
						Url.generateUsingDomain(
							`/testing/answer/${paperID}`,
							this._domain
						),
						{
							withCredentials: true
						}
					)

					this._log('完成答题')
					this._port.send(new FinishAnswer())
				} catch (e) {
					Error.handle(e)
					this._log('出现异常, 尝试重新登录')

					try {
						await this._tryLogin()
					} catch (e) {
						Error.handle(e)
						break
					}
				}
			}
		})

		Client.container.rebind(User).toSelf().inSingletonScope()
		this._running = false
	}

	@postConstruct()
	setup() {
		this._domain = toValue(Client.container.get(Redirector).target)
		this._port = Client.container.get(AutoLearnPort)

		this._max_login_attempts = Storage.sync.ref(
			this.generateDataKey('max_login_attempts'),
			3
		)

		Client.container.get(StopAutoLearn).addHandler(() => {
			Client.container.unbind(AutoLearner)
			this._stop = true
		})
	}

	protected _isFirstTry() {
		return this._attempts <= 0
	}

	protected _log(message: string) {
		this._port.send(new Log({ message }))
	}

	protected async _tryLogin() {
		const loginTask = new LoginTask(this._account)

		if (await loginTask.try()) {
			if (this._isFirstTry()) {
				const loadProductResponse = await axios.get<HTMLElement>(
					Url.generateUsingDomain(
						'/course/getProducts',
						loginTask.domain
					),
					{
						headers: {
							'X-Requested-With': 'XMLHttpRequest'
						},
						responseType: 'document',
						withCredentials: true
					}
				)

				const selected = new Promise(resolve => {
					Client.container
						.get(SelectProduct)
						.addHandler(async data => {
							const params = new URLSearchParams()
							params.append('rememberMe', '0')
							params.append('productId', data.id.toString())

							await axios.post(
								Url.generateUsingDomain(
									`/select.shtml`,
									loginTask.domain
								),
								params,
								{
									responseType: 'document',
									withCredentials: true
								}
							)

							resolve(true)
						})
				})

				this._port.send(
					new RequireSelect({
						items: Object.fromEntries(
							Array.from(
								loadProductResponse.data.querySelectorAll<HTMLElement>(
									'.skill-tc-ul li'
								)
							).map(element => {
								const a = element.querySelector('a')
								const span = element.querySelector('span')

								return [
									`${a?.innerText} (${span?.innerText})`,
									Number(a?.getAttribute('data-productid'))
								]
							})
						)
					})
				)

				await selected
			}

			await axios.get<HTMLElement>(
				Url.generateUsingDomain(
					await loginTask.getFinalLink(),
					this._domain
				),
				{
					responseType: 'document',
					withCredentials: true
				}
			)

			return
		}

		if (++this._loginFailedCount > toValue(this._max_login_attempts)) {
			throw new ApplicationException(
				'登录失败, 次数已超最大限额'
			).setLogger(this.logger)
		}
	}
}
