import Action from '@/modules/Action/Action.ts'
import ActionRegistry from '@/plugins/Bundle/modules/Registry/ActionRegistry.ts'
import ModuleProvider from '@/modules/Bootstrap/ModuleProvider.ts'

export default class ActionProvider extends ModuleProvider {
	protected readonly _items = Object.values(
		import.meta.glob<{
			default: new () => InstanceType<typeof Action>
		}>('../include/Action/*', {
			eager: true
		})
	).map(module => {
		return module.default
	})

	protected readonly _registry = ActionRegistry
}
