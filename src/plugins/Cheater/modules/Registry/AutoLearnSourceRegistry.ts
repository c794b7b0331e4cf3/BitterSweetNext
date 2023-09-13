import Registry from '@/modules/Registry/Registry.ts'
import AutoLearnSource from '@/plugins/Cheater/modules/AutoLearn/AutoLearnSource.ts'

export default class AutoLearnSourceRegistry extends Registry<
	InstanceType<typeof AutoLearnSource>
> {}
