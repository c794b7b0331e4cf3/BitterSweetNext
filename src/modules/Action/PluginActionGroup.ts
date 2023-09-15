import Plugin from '@/modules/Plugin/Plugin.ts'
import Client from '@/modules/Base/Client.ts'
import ActionGroup from '@/modules/Action/ActionGroup.ts'
import { Construct } from '@/types/utils'

export default class PluginActionGroup extends ActionGroup {
	readonly name

	constructor(base: Construct<typeof Plugin>) {
		super()
		this.name = `[插件] ${Client.container.resolve(base).name}`
	}
}
