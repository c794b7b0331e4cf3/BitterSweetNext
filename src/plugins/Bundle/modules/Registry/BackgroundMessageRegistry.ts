import Registry from '@/modules/Registry/Registry.ts'
import BackgroundMessage from '@/modules/Background/BackgroundMessage.ts'
import { injectable } from 'inversify'

@injectable()
export default class BackgroundMessageRegistry extends Registry<
	InstanceType<typeof BackgroundMessage>
> {}
