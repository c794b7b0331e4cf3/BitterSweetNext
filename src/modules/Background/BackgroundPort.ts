import { runtime, Runtime } from 'webextension-polyfill'
import { injectable } from 'inversify'
import BackgroundPortMessage from '@/modules/Background/BackgroundPortMessage.ts'
import Client from '@/modules/Base/Client.ts'

@injectable()
export default abstract class BackgroundPort {
	abstract readonly id: string
	abstract readonly name: string

	protected readonly _ports = new Set<Runtime.Port>()

	get logger() {
		return Client.logger
			.getSubLogger({
				name: '背景端口'
			})
			.getSubLogger({
				name: this.name
			})
	}

	send(message: InstanceType<typeof BackgroundPortMessage>) {
		for (const port of this._ports) {
			port.postMessage(message)
		}
	}

	addReceiver(port: Runtime.Port) {
		this._ports.add(port)

		port.onDisconnect.addListener(port => {
			this._ports.delete(port)
		})
	}

	connect() {
		return runtime.connect({
			name: this.id
		})
	}
}
