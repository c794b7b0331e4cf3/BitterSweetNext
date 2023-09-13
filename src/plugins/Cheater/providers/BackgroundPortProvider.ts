import ModuleProvider from '@/modules/Bootstrap/ModuleProvider.ts'
import BackgroundPortRegistry from '@/plugins/Bundle/modules/Registry/BackgroundPortRegistry.ts'
import BackgroundPort from '@/modules/Background/BackgroundPort.ts'

export default class BackgroundPortProvider extends ModuleProvider {
	protected readonly _registry = BackgroundPortRegistry

	protected readonly _items = Object.values(
		import.meta.glob<{
			default: new () => InstanceType<typeof BackgroundPort>
		}>('../include/BackgroundPort/*', {
			eager: true
		})
	).map(module => {
		return module.default
	})
}
