import Registry from '@/modules/Registry/Registry.ts'
import AutoLearnTarget from '@/plugins/Cheater/modules/AutoLearn/AutoLearnTarget.ts'

export default class AutoLearnTargetRegistry extends Registry<
	InstanceType<typeof AutoLearnTarget>
> {}
