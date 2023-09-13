import OptionMenu from '@/modules/Menu/OptionMenu.ts'
import OptionMenuRegistry from '@/plugins/Bundle/modules/Registry/OptionMenuRegistry.ts'
import ModuleProvider from '@/modules/Bootstrap/ModuleProvider.ts'

export default class OptionMenuProvider extends ModuleProvider {
	protected readonly _registry = OptionMenuRegistry

	protected readonly _items = Object.values(
		import.meta.glob<{
			default: new () => InstanceType<typeof OptionMenu>
		}>('../include/OptionMenu/*', {
			eager: true
		})
	).map(module => {
		return module.default
	})
}
