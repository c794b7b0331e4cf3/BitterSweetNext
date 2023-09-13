import ModuleProvider from '@/modules/Bootstrap/ModuleProvider.ts'
import PopupMenuRegistry from '@/plugins/Bundle/modules/Registry/PopupMenuRegistry.ts'
import OptionMenu from '@/modules/Menu/OptionMenu.ts'

export default class PopupMenuProvider extends ModuleProvider {
	protected readonly _registry = PopupMenuRegistry

	protected readonly _items = Object.values(
		import.meta.glob<{
			default: new () => InstanceType<typeof OptionMenu>
		}>('../include/PopupMenu/*', {
			eager: true
		})
	).map(module => {
		return module.default
	})
}
