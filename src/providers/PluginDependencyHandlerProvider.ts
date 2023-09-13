import Provider from '@/modules/Bootstrap/Provider.ts'
import Client from '@/modules/Base/Client.ts'
import Api from '@/modules/Helper/Api.ts'
import ApplicationException from '@/exceptions/ApplicationException.ts'
import PluginRegistry from '@/modules/Registry/PluginRegistry.ts'
import Error from '@/modules/Helper/Error.ts'
import PluginStateHandlerProvider from '@/providers/PluginStateHandlerProvider.ts'

export default class PluginDependencyHandlerProvider extends Provider {
	readonly depends_on = [PluginStateHandlerProvider]

	register() {
		const plugins = Client.container.resolve(PluginRegistry).toArray()

		plugins.forEach(plugin => {
			plugin.events.on('enable', () => {
				if (plugin.depends_on.length > 0) {
					const dependencies = plugin.depends_on
						.map(plugin => {
							return Client.container.resolve(plugin)
						})
						.filter(plugin => {
							return !toValue(plugin.state)
						})

					if (dependencies.length > 0) {
						dependencies.forEach(plugin => {
							toRef(plugin, 'state').value = true
						})

						Api.use(({ $message }) => {
							$message.success(
								`[插件][${plugin.name}] 依赖 ${dependencies
									.map(plugin => plugin.name)
									.join(', ')}, 已自动启用`
							)
						})
					}
				}
			})
		})

		plugins.forEach(plugin => {
			plugin.events.on('disable', () => {
				const dependencies = Client.container
					.resolve(PluginRegistry)
					.toArray()
					.filter(item => {
						return toValue(item.state)
					})
					.filter(item => {
						return !!item.depends_on.find(depend => {
							return (
								Client.container.resolve(depend) ===
								toRaw(plugin)
							)
						})
					})

				if (dependencies.length > 0) {
					toRef(plugin, 'state').value = true

					Error.handle(
						new ApplicationException(
							`被 ${dependencies
								.map(plugin => plugin.name)
								.join(', ')} 依赖，无法禁用`
						)
							.setLogger(this.logger)
							.shouldReport()
					)
				}
			})
		})
	}
}
