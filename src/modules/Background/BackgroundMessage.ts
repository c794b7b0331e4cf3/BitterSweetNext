import Client from '@/modules/Base/Client.ts'
import { injectable } from 'inversify'
import { runtime, Runtime } from 'webextension-polyfill'
import { MaybePromise } from '@/types/utils'

@injectable()
export default abstract class BackgroundMessage<
	T extends object = {},
	TReturn = void
> {
	abstract readonly id: string
	abstract readonly name: string

	get logger() {
		return Client.logger
			.getSubLogger({
				name: `背景消息`
			})
			.getSubLogger({
				name: this.name
			})
	}

	async send(data?: T, sender?: Runtime.MessageSender) {
		if (Client.runtime === 'background') {
			return this.callback(data ?? ({} as T), sender ?? {})
		}

		return (await runtime.sendMessage({
			name: this.id,
			data
		})) as TReturn
	}

	protected abstract callback(
		data: T,
		sender: Runtime.MessageSender
	): MaybePromise<TReturn>
}
