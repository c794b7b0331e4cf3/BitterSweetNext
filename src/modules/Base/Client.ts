import '@abraham/reflection'
import { Container } from 'inversify'
import { createPinia } from 'pinia'
import { createMemoryHistory, createRouter } from 'vue-router'
import { createPersistedState } from 'pinia-plugin-persistedstate'
import { NEmpty } from 'naive-ui'
import Popup from '@/components/Pages/Popup.vue'
import Options from '@/components/Pages/Options.vue'
import EventBus from 'js-event-bus'
import { Runtime } from '@/types/modules/App'
import { Logger } from 'tslog'
import ApplicationException from '@/exceptions/ApplicationException.ts'

export default class Client {
	static env
	static events
	static logger

	static pinia
	static router

	static kgc_domains

	protected static _container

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
			).setLogger(this.logger)
		}

		this._runtime = value
	}

	static {
		this._container = new Container()

		this.env = import.meta.env satisfies ImportMetaEnv
		this.events = new EventBus()
		this.logger = new Logger()

		this.pinia = createPinia()
		this.pinia.use(createPersistedState())

		this.kgc_domains = this.env.VITE_APP_KGC_DOMAINS.split(',')

		this.router = createRouter({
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
