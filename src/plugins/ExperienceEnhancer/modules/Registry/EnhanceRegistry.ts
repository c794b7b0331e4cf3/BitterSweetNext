import Registry from '@/modules/Registry/Registry.ts'
import Enhance from '@/plugins/ExperienceEnhancer/modules/Enhance/Enhance.ts'

export default class EnhanceRegistry extends Registry<
	InstanceType<typeof Enhance>
> {}
