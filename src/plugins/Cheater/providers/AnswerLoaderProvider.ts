import ModuleProvider from '@/modules/Bootstrap/ModuleProvider.ts'
import AnswerLoader from '@/plugins/Cheater/modules/AnswerLoader/AnswerLoader.ts'
import AnswerLoaderRegistry from '@/plugins/Cheater/modules/Registry/AnswerLoaderRegistry.ts'

export default class AnswerLoaderProvider extends ModuleProvider {
	protected readonly _registry = AnswerLoaderRegistry

	protected readonly _items = Object.values(
		import.meta.glob<{
			default: new () => InstanceType<typeof AnswerLoader>
		}>('../include/AnswerLoader/*', {
			eager: true
		})
	).map(module => {
		return module.default
	})
}
