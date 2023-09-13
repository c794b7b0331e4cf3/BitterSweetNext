import Registry from '@/modules/Registry/Registry.ts'
import AnswerLoader from '@/plugins/Cheater/modules/AnswerLoader/AnswerLoader.ts'

export default class AnswerLoaderRegistry extends Registry<
	InstanceType<typeof AnswerLoader>
> {}
