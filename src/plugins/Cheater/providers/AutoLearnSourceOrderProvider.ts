import ModuleProvider from '@/modules/Bootstrap/ModuleProvider.ts'
import AutoLearnTarget from '@/plugins/Cheater/modules/AutoLearn/AutoLearnTarget.ts'
import AutoLearnSourceOrderRegistry from '@/plugins/Cheater/modules/Registry/AutoLearnSourceOrderRegistry.ts'

export default class AutoLearnTargetProvider extends ModuleProvider {
	protected readonly _registry = AutoLearnSourceOrderRegistry

	protected readonly _items = Object.values(
		import.meta.glob<{
			default: new () => InstanceType<typeof AutoLearnTarget>
		}>('../include/AutoLearnSourceOrder/*', {
			eager: true
		})
	).map(module => {
		return module.default
	})
}
