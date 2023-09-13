import { Function } from 'ts-toolbelt'
import Client from '@/modules/Base/Client.ts'
import { App, createApp } from 'vue'
import ApplicationException from '@/exceptions/ApplicationException.ts'

export default class VueApp {
	constructor(...args: Function.Parameters<typeof createApp>) {
		this._instance = createApp(...args)
		this._instance.use(Client.pinia)
		this._instance.use(Client.router)
	}

	protected _container?: HTMLElement

	get container() {
		if (this._container === undefined) {
			throw new ApplicationException('容器不存在')
		}

		return this._container
	}

	protected _instance: App

	get instance() {
		return this._instance
	}

	deploy() {
		this._instance.mount(this.container)
	}

	setContainer(value: typeof this._container) {
		this._container = value
	}

	createNewContainer() {
		this._container = document.createElement('div')
	}

	deployToDocument() {
		if (this._container === undefined) {
			this.createNewContainer()
		}

		this.container.setAttribute('id', 'app')
		document.body.appendChild(this.container)

		this.deploy()
	}

	destroy() {
		this._instance.unmount()
		this.container.remove()
	}
}
