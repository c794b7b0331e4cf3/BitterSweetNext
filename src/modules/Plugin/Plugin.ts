import EventBus from 'js-event-bus'
import Storage from '@/modules/Base/Storage.ts'
import { injectable, postConstruct } from 'inversify'
import Client from '@/modules/Base/Client.ts'
import { Ref } from 'vue'
import CenterEmpty from '@/components/Shared/CenterEmpty.vue'
import Error from '@/modules/Helper/Error.ts'
import PluginOptionMenu from '@/modules/Menu/PluginOptionMenu.ts'

@injectable()
export default abstract class Plugin {
	abstract readonly id: string
	abstract readonly name: string
	readonly depends_on: (new () => Plugin)[] = []

	readonly events = new EventBus()
	readonly initialState: boolean = false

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
	protected setup() {
		this._state = Storage.sync.ref<boolean>(
			this.generateDataKey('state'),
			this.initialState
		)
	}
}
