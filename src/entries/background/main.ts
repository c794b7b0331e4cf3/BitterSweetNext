import Client from '@/modules/Base/Client.ts'
import Error from '@/modules/Helper/Error.ts'
import Loader from '@/modules/Base/Loader.ts'
import Provider from '@/modules/Bootstrap/Provider.ts'
import Bootstrap from '@/modules/Base/Bootstrap.ts'

try {
	await Bootstrap.loadProviders()
	Client.runtime = 'background'

	const providers = new Loader(
		Object.values(
			import.meta.glob<{
				default: new () => InstanceType<typeof Provider>
			}>('./providers/*', {
				eager: true
			})
		).map(provider => {
			return new provider.default()
		})
	).resolve()

	for (const provider of providers) {
		await provider.setup()
	}

	for (const provider of providers) {
		await provider.register()
	}
} catch (e) {
	Error.handle(e)
}
