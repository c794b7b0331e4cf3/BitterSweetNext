import Registry from '@/modules/Registry/Registry.ts'
import PopupFunction from '@/modules/PopupFunction/PopupFunction.ts'
import { injectable } from 'inversify'

@injectable()
export default class PopupFunctionRegistry extends Registry<
	InstanceType<typeof PopupFunction>
> {}
