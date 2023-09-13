import Registry from '@/modules/Registry/Registry.ts'
import CaptchaResolver from '@/plugins/AccountSwitcher/modules/CaptchaResolver/CaptchaResolver.ts'
import { injectable } from 'inversify'

@injectable()
export default class CaptchaResolverRegistry extends Registry<
	InstanceType<typeof CaptchaResolver>
> {}
