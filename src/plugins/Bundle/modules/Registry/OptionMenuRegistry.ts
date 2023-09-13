import Registry from '@/modules/Registry/Registry.ts'
import OptionMenu from '@/modules/Menu/OptionMenu.ts'
import { injectable } from 'inversify'

@injectable()
export default class OptionMenuRegistry extends Registry<
	InstanceType<typeof OptionMenu>
> {}
