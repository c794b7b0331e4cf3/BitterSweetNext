import Client from '@/modules/Base/Client.ts'
import { injectable } from 'inversify'

@injectable()
export default abstract class BackgroundPortMessage<T extends object = {}> {
	abstract readonly id: string
	abstract readonly name: string

	constructor(readonly data: T = {} as T) {}

	get logger() {
		return Client.logger
			.getSubLogger({
				name: '背景端口消息'
			})
			.getSubLogger({
				name: this.name
			})
	}
}
