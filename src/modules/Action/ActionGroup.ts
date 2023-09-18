import { injectable } from 'inversify'
import { Named } from '@/types/interfaces'
import { Construct } from '@/types/utils'
import Plugin from '@/modules/Plugin/Plugin.ts'
import Client from '@/modules/Base/Client.ts'

@injectable()
export default class ActionGroup implements Named {
	constructor(readonly name: string) {}

	static createUsingPlugin(base: Construct<typeof Plugin>) {
		return new ActionGroup(`[插件] ${Client.container.resolve(base).name}`)
	}
}
