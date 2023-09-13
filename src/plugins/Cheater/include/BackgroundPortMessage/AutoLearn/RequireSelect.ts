import BackgroundPortMessage from '@/modules/Background/BackgroundPortMessage.ts'
import { injectable } from 'inversify'

@injectable()
export default class RequireSelect extends BackgroundPortMessage<{
	items: Record<string, number>
}> {
	readonly id = 'require_select'
	readonly name = '需要选择'
}
