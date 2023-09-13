import BackgroundMessage from '@/modules/Background/BackgroundMessage.ts'
import BackgroundMessageRegistry from '@/plugins/Bundle/modules/Registry/BackgroundMessageRegistry.ts'
import ModuleProvider from '@/modules/Bootstrap/ModuleProvider.ts'

export default class BackgroundMessageProvider extends ModuleProvider {
	protected readonly _items = Object.values(
		import.meta.glob<{
			default: new () => InstanceType<typeof BackgroundMessage>
		}>('../include/BackgroundMessage/*', {
			eager: true
		})
	).map(module => {
		return module.default
	})

	protected readonly _registry = BackgroundMessageRegistry
}
