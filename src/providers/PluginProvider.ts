import Plugin from '@/modules/Plugin/Plugin.ts'
import PluginRegistry from '@/modules/Registry/PluginRegistry.ts'
import ModuleProvider from '@/modules/Bootstrap/ModuleProvider.ts'
import Loader from '@/modules/Base/Loader.ts'
import ApplicationException from '@/exceptions/ApplicationException.ts'

export default class PluginProvider extends ModuleProvider {
	protected readonly _registry = PluginRegistry

	get items() {
		const items = Object.values(
			import.meta.glob<{
				default: new () => InstanceType<typeof Plugin>
			}>('@/plugins/*/index.*', {
				eager: true
			})
		).map(module => module.default)

		return Array.from(
			new Loader(
				items.map(module => {
					return new module()
				})
			).resolve()
		).map(module => {
			const target = items.find(item => module instanceof item)

			if (target === undefined) {
				throw new ApplicationException('目标项查找失败').setLogger(
					this.logger
				)
			}

			return target
		})
	}
}
