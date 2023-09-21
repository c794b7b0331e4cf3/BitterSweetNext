import { Component, MaybeRef, VNode } from 'vue'
import { MenuOption, NIcon } from 'naive-ui'
import { RouterLink } from 'vue-router'
import Client from '@/modules/Base/Client.ts'
import { injectable, postConstruct } from 'inversify'
import {
	CanGenerateDataKey,
	Identifiable,
	Loggable,
	MustSetup,
	Named
} from '@/types/interfaces'
import { Box } from '@vicons/tabler'

@injectable()
export default abstract class Menu
	implements Identifiable, Named, CanGenerateDataKey, Loggable, MustSetup
{
	abstract readonly id: string
	abstract readonly name: string

	readonly icon: Component = Box
	protected readonly _children: MaybeRef<Menu[]> = []
	protected readonly _group: string = 'menu'

	get children() {
		return this._children
	}

	get logger() {
		return Client.logger
			.getSubLogger({
				name: `选项菜单`
			})
			.getSubLogger({
				name: this.name
			})
	}

	get option(): MenuOption {
		const shared = {
			icon: () =>
				h(NIcon, {
					component: toRaw(this.icon)
				})
		} satisfies MenuOption

		const children = toValue(this._children)

		if (children.length > 0) {
			return {
				...shared,
				type: 'group',
				label: this.name,
				children: children.map(menu => {
					return menu.option
				})
			} satisfies MenuOption
		}

		return {
			...shared,
			label: () => {
				return h(
					RouterLink,
					{
						to: {
							name: this.generateDataKey('route')
						}
					},
					() => this.name
				)
			},
			key: this.generateDataKey('route')
		} satisfies MenuOption
	}

	generateDataKey(key: string) {
		return `menu.${this._group}.${this.id}.${key}`
	}

	abstract render(): VNode

	@postConstruct()
	protected setup() {
		const routeName = this.generateDataKey('route')

		if (Client.router.hasRoute(routeName)) {
			return
		}

		Client.router.addRoute(this._group, {
			path: this.id.replace(/\./g, '/'),
			name: routeName,
			component: this.render()
		})

		const registeredRouteNames = new Set<string>()

		watch(
			toRef(this, 'children'),
			items => {
				registeredRouteNames.forEach(name => {
					Client.router.removeRoute(name)
				})

				registeredRouteNames.clear()

				items?.forEach((menu: InstanceType<typeof Menu>) => {
					const routeName = menu.generateDataKey('route')

					Client.router.addRoute(this._group, {
						path: menu.id.replace(/\./g, '/'),
						name: routeName,
						component: menu.render()
					})

					registeredRouteNames.add(routeName)
				})
			},
			{
				immediate: true
			}
		)
	}
}
