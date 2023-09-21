import ActionGroup from '@/modules/Action/ActionGroup.ts'
import Storage from '@/modules/Base/Storage.ts'
import Client from '@/modules/Base/Client.ts'
import { injectable, postConstruct } from 'inversify'
import { Ref } from 'vue'
import {
	CanGenerateDataKey,
	Identifiable,
	Loggable,
	Modular,
	MustSetup,
	Named
} from '@/types/interfaces'
import { Nullable } from '@/types/utils'
import ActionRegistry from '@/plugins/Bundle/modules/Registry/ActionRegistry.ts'

type Key = Nullable<string>

@injectable()
export default abstract class Action
	implements
		Identifiable,
		Named,
		Loggable,
		CanGenerateDataKey,
		MustSetup,
		Modular
{
	abstract readonly id: string
	abstract readonly name: string
	abstract readonly group: InstanceType<typeof ActionGroup>

	get registry() {
		return Client.container.resolve(ActionRegistry)
	}

	protected _key!: Ref<Key>

	get key() {
		return this._key
	}

	get logger() {
		return Client.logger
			.getSubLogger({
				name: `操作`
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

	generateDataKey(key: string) {
		return `action.${this.id}.${key}`
	}

	abstract callback(): void

	@postConstruct()
	protected setup(initialKey: Key = null) {
		this._key = Storage.sync.ref(this.generateDataKey('key'), initialKey)
	}
}
