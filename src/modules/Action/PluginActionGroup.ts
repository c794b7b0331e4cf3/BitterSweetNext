import Plugin from '@/modules/Plugin/Plugin.ts'
import Client from '@/modules/Base/Client.ts'
import ActionGroup from '@/modules/Action/ActionGroup.ts'

export default class PluginActionGroup extends ActionGroup {
	readonly id: string
	readonly name: string

	protected readonly _plugin: InstanceType<typeof Plugin>

	constructor(base: new () => InstanceType<typeof Plugin>) {
		super()

		this._plugin = Client.container.resolve(base)
		this.id = this._plugin.generateDataKey('action_group')
		this.name = `[插件] ${this._plugin.name}`
	}
}
