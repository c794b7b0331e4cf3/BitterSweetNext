import Provider from '@/modules/Bootstrap/Provider.ts'
import Client from '@/modules/Base/Client.ts'
import Registry from '@/modules/Registry/Registry.ts'
import { Construct, MaybePromise } from '@/types/utils'
import Error from '@/modules/Helper/Error.ts'
import { injectable } from 'inversify'
import { DefaultCatch } from 'catch-decorator-ts'
import { Identifiable } from '@/types/interfaces'

@injectable()
export default abstract class ModuleProvider<
	T extends Identifiable = Identifiable,
	TC extends Construct<T> = Construct<T>
> extends Provider {
	protected abstract readonly _registry: new () => Registry<T>
	protected readonly _items: MaybePromise<TC[]> = []

	get items() {
		return this._items
	}

	async setup() {
		if (!Client.container.isBound(this._registry)) {
			Client.container.bind(this._registry).toSelf().inSingletonScope()
		}

		for (const item of await this.items) {
			Client.container.bind(item).toSelf().inSingletonScope()
			Client.container.resolve(item)
		}
	}

	@DefaultCatch(Error.handle)
	async register() {
		for (const item of await this.items) {
			const instance = Client.container.resolve(item)
			Client.container.resolve(this._registry).add(instance)
		}
	}

	@DefaultCatch(Error.handle)
	async unregister() {
		for (const item of await this.items) {
			const instance = Client.container.resolve(item)
			Client.container.resolve(this._registry).delete(instance)
		}
	}
}
