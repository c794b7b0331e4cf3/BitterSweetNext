import Registry from '@/modules/Registry/Registry.ts'
import Plugin from '@/modules/Plugin/Plugin.ts'
import { injectable } from 'inversify'

@injectable()
export default class PluginRegistry extends Registry<
	InstanceType<typeof Plugin>
> {}
