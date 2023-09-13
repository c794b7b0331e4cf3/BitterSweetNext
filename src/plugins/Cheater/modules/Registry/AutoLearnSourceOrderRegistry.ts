import Registry from '@/modules/Registry/Registry.ts'
import AutoLearnSourceOrder from '@/plugins/Cheater/modules/AutoLearn/AutoLearnSourceOrder.ts'

export default class AutoLearnSourceOrderRegistry extends Registry<
	InstanceType<typeof AutoLearnSourceOrder>
> {}
