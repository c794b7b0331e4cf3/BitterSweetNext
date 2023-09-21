import EventBus from 'js-event-bus'
import Storage from '@/modules/Base/Storage.ts'
import { injectable, postConstruct } from 'inversify'
import Client from '@/modules/Base/Client.ts'
import { Ref } from 'vue'
import CenterEmpty from '@/components/Shared/CenterEmpty.vue'
import Error from '@/modules/Helper/Error.ts'
import PluginOptionMenu from '@/modules/Menu/PluginOptionMenu.ts'
import {
	CanGenerateDataKey,
	HasDepends,
	HasEvents,
	Identifiable,
	Loggable,
	Modular,
	MustSetup,
	Named
} from '@/types/interfaces'
import { Construct } from '@/types/utils'
import PluginRegistry from '@/modules/Registry/PluginRegistry.ts'

@injectable()
export default abstract class Plugin
	implements
		Identifiable,
		Named,
		Loggable,
		CanGenerateDataKey,
		HasEvents,
		HasDepends<Plugin>,
		MustSetup,
		Modular
{
	abstract readonly id: string
	abstract readonly name: string
	readonly depends_on: Construct<Plugin>[] = []

	readonly events = new EventBus()

	constructor() {
		this.events.on('enable', () => {
			try {
				this.install()
			} catch (e) {
				Error.handle(e)
			}
		})

		this.events.on('disable', () => {
			try {
				this.uninstall()
			} catch (e) {
				Error.handle(e)
			}
		})
	}

	get registry() {
		return Client.container.resolve(PluginRegistry)
	}

	protected _state!: Ref<boolean>

	get state() {
		return this._state
	}

	protected _running = false

	get running() {
		return this._running
	}

	get logger() {
		return Client.logger
			.getSubLogger({
				name: '插件'
			})
			.getSubLogger({
				name: this.name
			})
	}

	get menu() {
		return new PluginOptionMenu(this)
	}

	register() {
		this.registry.add(this)
	}

	unregister() {
		this.registry.delete(this)
	}

	renderOption() {
		return h(CenterEmpty, null, () => '无可配置项')
	}

	generateDataKey(key: string) {
		return `plugin.${this.id}.${key}`
	}

	install() {
		this._running = true
	}

	uninstall() {
		this._running = false
	}

	@postConstruct()
	protected setup(initialState = false) {
		this._state = Storage.sync.ref<boolean>(
			this.generateDataKey('state'),
			initialState
		)
	}
}
