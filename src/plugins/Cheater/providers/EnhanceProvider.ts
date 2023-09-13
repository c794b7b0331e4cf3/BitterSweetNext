import EnhanceRegistry from '@/plugins/ExperienceEnhancer/modules/Registry/EnhanceRegistry.ts'
import Enhance from '@/plugins/ExperienceEnhancer/modules/Enhance/Enhance.ts'
import ModuleProvider from '@/modules/Bootstrap/ModuleProvider.ts'

export default class EnhanceProvider extends ModuleProvider {
	protected readonly _items = Promise.all(
		Object.values(
			import.meta.glob<{
				default: new () => InstanceType<typeof Enhance>
			}>('../include/Enhance/*')
		).map(async load => {
			const module = await load()
			return module.default
		})
	)

	protected readonly _registry = EnhanceRegistry
}
