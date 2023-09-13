import ModuleProvider from '@/modules/Bootstrap/ModuleProvider.ts'
import BackgroundPortRegistry from '@/plugins/Bundle/modules/Registry/BackgroundPortRegistry.ts'

export default class BackgroundPortProvider extends ModuleProvider {
	protected readonly _registry = BackgroundPortRegistry
}
