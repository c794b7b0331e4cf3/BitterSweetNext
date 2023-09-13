import ModuleProvider from '@/modules/Bootstrap/ModuleProvider.ts'
import BackgroundPortMessageRegistry from '@/plugins/Bundle/modules/Registry/BackgroundPortMessageRegistry.ts'

export default class BackgroundPortMessageProvider extends ModuleProvider {
	protected readonly _registry = BackgroundPortMessageRegistry
}
