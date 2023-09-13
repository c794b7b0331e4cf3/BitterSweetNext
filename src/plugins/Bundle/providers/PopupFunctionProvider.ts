import PopupFunction from '@/modules/PopupFunction/PopupFunction.ts'
import PopupFunctionRegistry from '@/plugins/Bundle/modules/Registry/PopupFunctionRegistry.ts'
import ModuleProvider from '@/modules/Bootstrap/ModuleProvider.ts'

export default class PopupFunctionProvider extends ModuleProvider {
	protected readonly _registry = PopupFunctionRegistry

	protected readonly _items = Object.values(
		import.meta.glob<{
			default: new () => InstanceType<typeof PopupFunction>
		}>('../include/PopupFunction/*', {
			eager: true
		})
	).map(module => {
		return module.default
	})
}
