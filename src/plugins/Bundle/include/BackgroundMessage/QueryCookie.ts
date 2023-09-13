import { Cookies, cookies } from 'webextension-polyfill'
import BackgroundMessage from '@/modules/Background/BackgroundMessage.ts'
import { injectable } from 'inversify'
import Url from '@/modules/Helper/Url.ts'

interface Data {
	name: string
	domain: string
}

@injectable()
export default class QueryCookie extends BackgroundMessage<
	Data,
	Cookies.Cookie | null
> {
	readonly id = 'query_cookie'
	readonly name = '查询 Cookie'

	protected callback(data: Data) {
		return cookies.get({
			name: data.name,
			url: Url.generateUsingDomain(`/`, data.domain)
		})
	}
}
