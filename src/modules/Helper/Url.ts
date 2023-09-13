import { MaybePromise } from '@/types/utils'

export default class Url {
	static domain = location.host

	static async wrapNewCurrentDomain(
		domain: string,
		callback: () => MaybePromise<void>
	) {
		const originalDomain = Url.domain
		Url.domain = domain
		await callback()
		Url.domain = originalDomain
	}

	static generateUsingCurrentDomain(base: string) {
		return Url.generateUsingDomain(base, Url.domain)
	}

	static generateUsingDomain(base: string, domain: string) {
		const link = new URL(base, `https://${domain}`)
		link.host = domain
		return link.toString()
	}
}
