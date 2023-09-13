import BackgroundMessage from '@/modules/Background/BackgroundMessage.ts'
import { cookies } from 'webextension-polyfill'
import { omit } from 'remeda'
import { injectable } from 'inversify'
import Url from '@/modules/Helper/Url.ts'

interface Data {
	sources: string[]
	target: string
}

@injectable()
export default class TransferCookies extends BackgroundMessage<Data> {
	readonly id = 'transfer_cookies'
	readonly name = '转移 Cookies'

	protected async callback(data: Data) {
		for (const domain of data.sources) {
			const allCookies = await cookies.getAll({ domain })

			for (const cookie of allCookies) {
				await cookies.remove({
					...omit(cookie, [
						'domain',
						'hostOnly',
						'httpOnly',
						'path',
						'sameSite',
						'secure',
						'session',
						'value',
						'expirationDate'
					]),
					url: Url.generateUsingDomain(cookie.path, domain)
				})

				await cookies.set({
					...omit(cookie, ['hostOnly', 'session']),
					domain: data.target,
					url: Url.generateUsingDomain(cookie.path, data.target)
				})
			}
		}
	}
}
