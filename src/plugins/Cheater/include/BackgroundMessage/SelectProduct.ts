import ExternalBackgroundMessage from '@/modules/Background/ExternalBackgroundMessage.ts'
import { injectable } from 'inversify'

interface Data {
	id: number
}

@injectable()
export default class SelectProduct extends ExternalBackgroundMessage<Data> {
	readonly id = 'select_product'
	readonly name = '选择产品'
}
