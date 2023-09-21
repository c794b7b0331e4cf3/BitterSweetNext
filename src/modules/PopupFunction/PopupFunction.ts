import { VNode } from 'vue'
import Client from '@/modules/Base/Client.ts'
import { injectable } from 'inversify'
import { Identifiable, Loggable, Named } from '@/types/interfaces'

@injectable()
export default abstract class PopupFunction
	implements Identifiable, Named, Loggable
{
	abstract readonly id: string
	abstract readonly name: string

	get logger() {
		return Client.logger
			.getSubLogger({
				name: '弹窗功能'
			})
			.getSubLogger({
				name: this.name
			})
	}

	abstract render(): VNode
}
