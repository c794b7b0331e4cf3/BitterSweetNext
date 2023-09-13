import BackgroundMessage from '@/modules/Background/BackgroundMessage.ts'
import { injectable } from 'inversify'
import { Runtime } from 'webextension-polyfill'

type Handler<T> = (data: T, sender: Runtime.MessageSender) => void

@injectable()
export default abstract class ExternalBackgroundMessage<
	T extends object = {}
> extends BackgroundMessage<T> {
	protected readonly _handlers = new Set<Handler<T>>()

	addHandler(handler: Handler<T>) {
		this._handlers.add(handler)
	}

	protected callback(data: T, sender: Runtime.MessageSender) {
		this._handlers.forEach(handle => {
			handle(data, sender)
		})
	}
}
