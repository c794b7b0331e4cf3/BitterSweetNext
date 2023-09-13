import Registry from '@/modules/Registry/Registry.ts'
import BackgroundPortMessage from '@/modules/Background/BackgroundPortMessage.ts'

export default class BackgroundPortMessageRegistry extends Registry<
	InstanceType<typeof BackgroundPortMessage>
> {}
