import EventBus from 'js-event-bus'
import Storage from '@/modules/Base/Storage.ts'
import Client from '@/modules/Base/Client.ts'
import ExperienceEnhancer from '@/plugins/ExperienceEnhancer'
import { injectable, postConstruct } from 'inversify'
import { Ref } from 'vue'
import CenterEmpty from '@/components/Shared/CenterEmpty.vue'
import Error from '@/modules/Helper/Error.ts'

@injectable()
export default abstract class Enhance {
	abstract readonly id: string
	abstract readonly name: string

	readonly events = new EventBus()
	readonly initialState: boolean = false

	readonly matches: string[] = []
	readonly excludes: string[] = []

	protected _state!: Ref<boolean>

	get state() {
		return this._state
	}

	get logger() {
		return Client.container
			.resolve(ExperienceEnhancer)
			.logger.getSubLogger({
				name: '增强器'
			})
			.getSubLogger({
				name: this.name
			})
	}

	protected _running = false

	get running() {
		return this._running
	}

	generateDataKey(key: string) {
		return Client.container
			.resolve(ExperienceEnhancer)
			.generateDataKey(`enhance.${this.id}.${key}`)
	}

	renderOption() {
		return h(CenterEmpty, null, () => '无可配置项')
	}

	install() {
		this._running = true
	}

	uninstall() {
		this._running = false
	}

	@postConstruct()
	protected setup() {
		this._state = Storage.sync.ref(
			this.generateDataKey('state'),
			this.initialState
		)

		this.events.on('enable', () => {
			try {
				if (!this._checkPath()) {
					return
				}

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

	protected _checkPath() {
		if (this.matches.length > 0) {
			const hasMatchedPath = this.matches.some(match => {
				return location.pathname.includes(match)
			})

			if (!hasMatchedPath) {
				return false
			}
		}

		if (this.excludes.length > 0) {
			const hasExcludedPath = this.excludes.some(exclude => {
				return location.pathname.includes(exclude)
			})

			if (hasExcludedPath) {
				return false
			}
		}

		return true
	}
}
