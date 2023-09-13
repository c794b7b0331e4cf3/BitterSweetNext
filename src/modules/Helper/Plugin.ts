import PluginModule from '@/modules/Plugin/Plugin.ts'
import Provider from '@/modules/Bootstrap/Provider.ts'
import Loader from '@/modules/Base/Loader.ts'

export default class Plugin {
	static async usingProviders(
		providers: InstanceType<typeof Provider>[],
		target: InstanceType<typeof PluginModule>
	) {
		const resolvedProviders = new Loader(providers).resolve()

		for (const provider of resolvedProviders) {
			await provider.setup()
		}

		target.events.on('enable', async () => {
			for (const provider of resolvedProviders) {
				await provider.register()
			}
		})

		target.events.once('enable', () => {
			target.events.on('disable', async () => {
				for (const provider of resolvedProviders) {
					await provider.unregister()
				}
			})
		})
	}
}
