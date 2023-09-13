import CaptchaResolver from '@/plugins/AccountSwitcher/modules/CaptchaResolver/CaptchaResolver.ts'
import ModuleProvider from '@/modules/Bootstrap/ModuleProvider.ts'
import CaptchaResolverRegistry from '@/plugins/AccountSwitcher/modules/Registry/CaptchaResolverRegistry.ts'

export default class CaptchaResolverProvider extends ModuleProvider {
	protected readonly _registry = CaptchaResolverRegistry

	protected readonly _items = Object.values(
		import.meta.glob<{
			default: new () => InstanceType<typeof CaptchaResolver>
		}>('../include/CaptchaResolver/*', {
			eager: true
		})
	).map(module => {
		return module.default
	})
}
