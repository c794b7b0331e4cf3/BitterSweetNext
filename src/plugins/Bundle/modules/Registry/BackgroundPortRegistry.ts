import Registry from '@/modules/Registry/Registry.ts'
import BackgroundPort from '@/modules/Background/BackgroundPort.ts'

export default class BackgroundPortRegistry extends Registry<
	InstanceType<typeof BackgroundPort>
> {}
