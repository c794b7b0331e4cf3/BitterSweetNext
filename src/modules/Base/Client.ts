import '@abraham/reflection'
import { Container } from 'inversify'
import { createPinia, Pinia } from 'pinia'
import { createMemoryHistory, createRouter, Router } from 'vue-router'
import { createPersistedState } from 'pinia-plugin-persistedstate'
import { NEmpty } from 'naive-ui'
import Popup from '@/components/Pages/Popup.vue'
import Options from '@/components/Pages/Options.vue'
import EventBus from 'js-event-bus'
import { Runtime } from '@/types/modules/App'
import { Logger } from 'tslog'
import ApplicationException from '@/exceptions/ApplicationException.ts'
import { h } from 'vue'

export default class Client {
	protected static _env: ImportMetaEnv

	protected static _events: EventBus
	protected static _logger: Logger<unknown>

	static get events() {
		return this._events
	}
	protected static _pinia: Pinia

	static get logger() {
		return this._logger
	}
	protected static _router: Router

	static get pinia() {
		return this._pinia
	}
	protected static _kgc_domains: string[]

	static get router() {
		return this._router
	}
	protected static _container: Container

	static get kgc_domains() {
		return this._kgc_domains
	}

	static get env() {
		return this._env
	}

	static get container() {
		return this._container
	}

	protected static _runtime: Runtime

	static get runtime() {
		return this._runtime
	}

	static set runtime(value) {
		if (this._runtime !== undefined) {
			throw new ApplicationException(
				'当前运行环境无法被二次修改'
			).setLogger(this._logger)
		}

		this._runtime = value
	}

	static {
		this._container = new Container({
			defaultScope: 'Singleton',
			autoBindInjectable: true
		})

		this._env = import.meta.env
		this._events = new EventBus()
		this._logger = new Logger()

		this._pinia = createPinia()
		this._pinia.use(createPersistedState())

		this._kgc_domains = this._env.VITE_APP_KGC_DOMAINS.split(',')

		this._router = createRouter({
			history: createMemoryHistory(),
			routes: [
				{
					path: '/',
					name: 'home',
					component: h(NEmpty)
				},
				{
					path: '/popup',
					name: 'popup',
					component: Popup
				},
				{
					path: '/options',
					name: 'options',
					component: Options
				}
			]
		})
	}
}
