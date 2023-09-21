import Client from '@/modules/Base/Client.ts'
import { injectable } from 'inversify'
import { runtime, Runtime } from 'webextension-polyfill'
import { MaybePromise } from '@/types/utils'
import { Identifiable, Loggable, Modular, Named } from '@/types/interfaces'
import BackgroundMessageRegistry from '@/plugins/Bundle/modules/Registry/BackgroundMessageRegistry.ts'

@injectable()
export default abstract class BackgroundMessage<
		T extends object = {},
		TReturn = void
	>
	implements Identifiable, Named, Loggable, Modular
{
	abstract readonly id: string
	abstract readonly name: string

	get registry() {
		return Client.container.resolve(BackgroundMessageRegistry)
	}

	get logger() {
		return Client.logger
			.getSubLogger({
				name: `背景消息`
			})
			.getSubLogger({
				name: this.name
			})
	}

	register() {
		this.registry.add(this)
	}

	unregister() {
		this.registry.delete(this)
	}

	async send(
		data: T = {} as T,
		sender: Runtime.MessageSender = {}
	): Promise<TReturn> {
		if (Client.runtime === 'background') {
			return this.callback(data, sender)
		}

		return await runtime.sendMessage({
			name: this.id,
			data
		})
	}

	protected abstract callback(
		data: T,
		sender: Runtime.MessageSender
	): MaybePromise<TReturn>
}
