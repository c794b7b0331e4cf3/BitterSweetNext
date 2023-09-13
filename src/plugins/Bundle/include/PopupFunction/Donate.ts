import { HeartOutlined } from '@vicons/antd'
import SharedString from '@/modules/Base/SharedString.ts'
import { injectable } from 'inversify'
import PopupIconLinkButtonFunction from '@/modules/PopupFunction/PopupIconLinkButtonFunction.ts'

@injectable()
export default class Donate extends PopupIconLinkButtonFunction {
	readonly id = 'donate'
	readonly name = '赞助'

	readonly icon = HeartOutlined
	readonly link = `${SharedString.AFDIAN_PREFIX}/@WOSHIZHAZHA120`
}
