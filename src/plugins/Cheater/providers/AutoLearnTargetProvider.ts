import ModuleProvider from '@/modules/Bootstrap/ModuleProvider.ts'
import AutoLearnTarget from '@/plugins/Cheater/modules/AutoLearn/AutoLearnTarget.ts'
import AutoLearnTargetRegistry from '@/plugins/Cheater/modules/Registry/AutoLearnTargetRegistry.ts'

export default class AutoLearnTargetProvider extends ModuleProvider {
	protected readonly _registry = AutoLearnTargetRegistry

	protected readonly _items = Object.values(
		import.meta.glob<{
			default: new () => InstanceType<typeof AutoLearnTarget>
		}>('../include/AutoLearnTarget/*', {
			eager: true
		})
	).map(module => {
		return module.default
	})
}
