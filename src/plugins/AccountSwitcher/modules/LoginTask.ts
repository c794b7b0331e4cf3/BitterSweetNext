import axios, { AxiosResponse } from 'axios'
import {
	NButton,
	NImage,
	NotificationReactive,
	NSpace,
	NText,
	NTimeline,
	NTimelineItem
} from 'naive-ui'
import { find, omit } from 'remeda'
import Api from '@/modules/Helper/Api.ts'
import AccountSwitcher from '@/plugins/AccountSwitcher'
import Client from '@/modules/Base/Client.ts'
import Base64 from '@/plugins/AccountSwitcher/modules/Helper/Base64.ts'
import ApplicationException from '@/exceptions/ApplicationException.ts'
import CaptchaResolverRegistry from '@/plugins/AccountSwitcher/modules/Registry/CaptchaResolverRegistry.ts'
import ResultProcessorRegistry from '@/plugins/AccountSwitcher/modules/Registry/ResultProcessorRegistry.ts'
import Redirector from '@/plugins/Redirector'
import { VNode } from 'vue'
import { Account } from '@/plugins/AccountSwitcher/types'
import QueryCookie from '@/plugins/Bundle/include/BackgroundMessage/QueryCookie.ts'
import Url from '@/modules/Helper/Url.ts'

export default class LoginTask {
	readonly domain = 's.bdqn.cn'
	protected _account_switcher = Client.container.resolve(AccountSwitcher)

	protected _attempt = 1
	protected _notification!: NotificationReactive
	protected _logs = reactive<
		Partial<{
			title: string
			content: string | VNode
			type: 'default' | 'success' | 'info' | 'warning' | 'error'
		}>[]
	>([])

	constructor(protected _account: Account) {}

	get logger() {
		return this._account_switcher.logger.getSubLogger({
			name: '登录任务'
		})
	}

	async try() {
		this._setup()

		if (await this._checkSession()) {
			return true
		}

		return await this._checkResult(await this._tryLogin())
	}

	async start() {
		if (await this.try()) {
			await this._redirect()
		} else {
			await this._handleLoginFailed()
		}
	}

	async getFinalLink() {
		const response = await axios.options(
			Url.generateUsingDomain(`/cloudExam.shtml`, this.domain),
			{
				withCredentials: true
			}
		)

		return Url.generateUsingDomain(
			response.request.responseURL,
			toValue(Client.container.resolve(Redirector).target)
		)
	}

	protected async _checkResult(response: AxiosResponse) {
		if (response.request.responseURL.includes('login')) {
			this._logs.push({
				title: '登录失败',
				type: 'error'
			})

			if (!this._canRetry()) {
				this._logs.push({
					title: '重试次数已用尽',
					type: 'error'
				})

				throw new ApplicationException('登录失败').setLogger(
					this.logger
				)
			}

			return false
		}

		this._logs.push({
			title: '登录成功',
			content: h(
				NButton,
				{
					text: true,
					type: 'primary',
					onClick: () => {
						this._redirect()
					}
				},
				() => '点击跳转'
			),
			type: 'success'
		})

		return true
	}

	protected async _resolveCaptcha() {
		const captchaImageBlob = await this._fetchCaptcha()

		this._logs.push({
			title: '识别验证码',
			type: 'info'
		})

		const captchaResolver = Client.container
			.resolve(CaptchaResolverRegistry)
			.find(toValue(this._account_switcher.captcha_resolver))

		if (captchaResolver === null) {
			throw new ApplicationException('验证码识别器获取失败')
				.setLogger(this.logger)
				.shouldReport()
		}

		const code = await captchaResolver.resolve(captchaImageBlob.data)

		this._logs.push({
			title: '识别成功',
			content: code,
			type: 'success'
		})

		return code
	}

	protected async _tryLogin() {
		const code = await this._resolveCaptcha()

		this._logs.push({
			title: '发送登录请求',
			type: 'info'
		})

		const params = new URLSearchParams()
		params.append('LoginForm[username]', this._account.name)
		params.append('LoginForm[password]', this._account.password)
		params.append('LoginForm[verifyCode]', code)

		return await axios.post(
			Url.generateUsingDomain('/login', this.domain),
			params,
			{
				responseType: 'document',
				withCredentials: true
			}
		)
	}

	protected _setup() {
		if (!this._account_switcher.silent_login.value) {
			this._createNotification()
		}

		this._logs.push({
			title: `第 ${this._attempt} 次登录`
		})
	}

	protected async _checkSession() {
		if (this._attempt > 1) {
			return false
		}

		this._logs.push({
			title: '检查会话',
			type: 'info'
		})

		const logged = await this._checkSessionStatus()

		if (!logged) {
			return false
		}

		this._logs.push({
			title: '已登录',
			content: h(
				NButton,
				{
					text: true,
					type: 'primary',
					onClick: () => {
						this._redirect()
					}
				},
				() => '点击跳转'
			),
			type: 'success'
		})

		return true
	}

	protected _createNotification() {
		Api.use(({ $notification }) => {
			this._notification ??= $notification.create({
				title: this._account_switcher.name,
				description: () =>
					h(NSpace, { vertical: true, size: 0 }, [
						h(NText, { depth: 3 }, this._account.name),
						h(NText, { depth: 3 }, this._account.password)
					]),
				content: () =>
					h(NTimeline, null, () =>
						this._logs.map(item =>
							h(
								NTimelineItem,
								omit(item, ['content']),
								() => item.content
							)
						)
					)
			})
		})
	}

	protected _canRetry() {
		return this._attempt < this._account_switcher.max_retry.value
	}

	protected async _handleLoginFailed() {
		if (this._canRetry()) {
			this._attempt++

			setTimeout(() => {
				this.start()
			}, this._account_switcher.retry_wait.value)
		}
	}

	protected async _redirect() {
		const url = await this.getFinalLink()
		const processor = find(
			Client.container.resolve(ResultProcessorRegistry).toArray(),
			processor =>
				this._account_switcher.result_processor.value === processor.id
		)

		if (processor === undefined) {
			throw new ApplicationException(
				`结果处理器 ${this._account_switcher.result_processor.value} 查找失败`
			)
		}

		processor.handle(url)
	}

	protected async _checkSessionStatus() {
		const response = await axios.get(
			Url.generateUsingDomain('/', this.domain),
			{
				responseType: 'document',
				withCredentials: true
			}
		)

		if (!response.request.responseURL.includes('login')) {
			const cookie = await Client.container.resolve(QueryCookie).send({
				name: 'loginName',
				domain: this.domain
			})

			if (cookie === null) {
				throw new ApplicationException('Cookie 获取失败').setLogger(
					this.logger
				)
			}

			if (decodeURIComponent(cookie.value) === this._account.name) {
				return true
			}
		}

		return false
	}

	protected async _fetchCaptcha() {
		this._logs.push({
			title: '获取验证码',
			type: 'info'
		})

		const response = await axios.get<Blob>(
			Url.generateUsingDomain(`/captcha.shtml`, this.domain),
			{
				responseType: 'blob',
				withCredentials: true
			}
		)

		this._logs.push({
			title: '获取成功',
			content: h(NImage, {
				src: await Base64.convertFromBlob(response.data)
			}),
			type: 'success'
		})

		return response
	}
}
