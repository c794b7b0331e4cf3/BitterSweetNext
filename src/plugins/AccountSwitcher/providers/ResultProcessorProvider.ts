import ResultProcessor from '@/plugins/AccountSwitcher/modules/ResultProcessor/ResultProcessor.ts'
import ModuleProvider from '@/modules/Bootstrap/ModuleProvider.ts'
import ResultProcessorRegistry from '@/plugins/AccountSwitcher/modules/Registry/ResultProcessorRegistry.ts'

export default class ResultProcessorProvider extends ModuleProvider {
	protected readonly _registry = ResultProcessorRegistry

	protected readonly _items = Object.values(
		import.meta.glob<{
			default: new () => InstanceType<typeof ResultProcessor>
		}>('../include/ResultProcessor/*', {
			eager: true
		})
	).map(module => {
		return module.default
	})
}
