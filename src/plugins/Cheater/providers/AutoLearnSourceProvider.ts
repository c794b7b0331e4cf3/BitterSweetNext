import ModuleProvider from '@/modules/Bootstrap/ModuleProvider.ts'
import AutoLearnSourceRegistry from '@/plugins/Cheater/modules/Registry/AutoLearnSourceRegistry.ts'
import AutoLearnSource from '@/plugins/Cheater/modules/AutoLearn/AutoLearnSource.ts'

export default class AutoLearnSourceProvider extends ModuleProvider {
	protected readonly _registry = AutoLearnSourceRegistry

	protected readonly _items = Object.values(
		import.meta.glob<{
			default: new () => InstanceType<typeof AutoLearnSource>
		}>('../include/AutoLearnSource/*', {
			eager: true
		})
	).map(module => {
		return module.default
	})
}
