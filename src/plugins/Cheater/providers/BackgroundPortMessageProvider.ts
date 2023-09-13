import ModuleProvider from '@/modules/Bootstrap/ModuleProvider.ts'
import BackgroundPortMessageRegistry from '@/plugins/Bundle/modules/Registry/BackgroundPortMessageRegistry.ts'
import BackgroundPortMessage from '@/modules/Background/BackgroundPortMessage.ts'

export default class BackgroundPortMessageProvider extends ModuleProvider {
	protected readonly _registry = BackgroundPortMessageRegistry

	protected readonly _items = Object.values(
		import.meta.glob<{
			default: new () => InstanceType<typeof BackgroundPortMessage>
		}>('../include/BackgroundPortMessage/*', {
			eager: true
		})
	).map(module => {
		return module.default
	})
}
