import Loader from '@/modules/Base/Loader.ts'
import Provider from '@/modules/Bootstrap/Provider.ts'
import Error from '@/modules/Helper/Error.ts'
import { DefaultCatch } from 'catch-decorator-ts'

export default class Bootstrap {
	@DefaultCatch(Error.handle)
	static async loadProviders() {
		const providers = new Loader(
			Object.values(
				import.meta.glob<{
					default: new () => InstanceType<typeof Provider>
				}>('@/providers/*', {
					eager: true
				})
			).map(module => {
				return new module.default()
			})
		).resolve()

		for (const provider of providers) {
			await provider.setup()
		}

		for (const provider of providers) {
			await provider.register()
		}
	}
}
