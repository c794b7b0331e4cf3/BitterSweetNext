import EventBus from 'js-event-bus'
import Client from '@/modules/Base/Client.ts'
import ApplicationException from '@/exceptions/ApplicationException.ts'
import { injectable } from 'inversify'

@injectable()
export default abstract class Registry<T extends { id: string }> {
	readonly events = new EventBus()
	readonly items = reactive(new Set<T>())

	get logger() {
		return Client.logger.getSubLogger({
			name: '注册表'
		})
	}

	find<TReturn extends T>(id: string) {
		const result = this.toArray().find(item => id === item.id)

		if (result === undefined) {
			return null
		}

		return result as TReturn
	}

	tryFind<TReturn extends T>(id: string): TReturn {
		const result = this.find(id)

		if (result === null) {
			throw new ApplicationException('查找失败').setLogger(this.logger)
		}

		return result as TReturn
	}

	add(item: T) {
		if (this.find(item.id) !== null) {
			throw new ApplicationException(
				`已注册 ${item.id} 的实例`
			).setLogger(this.logger)
		}

		const result = this.items.add(item)
		this.events.emit('add')

		return result
	}

	toArray() {
		return Array.from(this.items)
	}

	delete(item: T) {
		const actualItem = this.find(item.id)

		if (actualItem === null) {
			throw new ApplicationException(
				`未注册 ${item.id} 的实例`
			).setLogger(this.logger)
		}

		const result = this.items.delete(actualItem)
		this.events.emit('delete')

		return result
	}
}
