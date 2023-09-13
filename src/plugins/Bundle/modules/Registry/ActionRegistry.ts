import Registry from '@/modules/Registry/Registry.ts'
import Action from '@/modules/Action/Action.ts'
import { injectable } from 'inversify'

@injectable()
export default class ActionRegistry extends Registry<
	InstanceType<typeof Action>
> {}
