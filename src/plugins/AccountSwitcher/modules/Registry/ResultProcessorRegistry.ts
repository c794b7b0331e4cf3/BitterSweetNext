import Registry from '@/modules/Registry/Registry.ts'
import ResultProcessor from '@/plugins/AccountSwitcher/modules/ResultProcessor/ResultProcessor.ts'
import { injectable } from 'inversify'

@injectable()
export default class ResultProcessorRegistry extends Registry<
	InstanceType<typeof ResultProcessor>
> {}
