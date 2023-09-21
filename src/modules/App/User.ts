import Client from '@/modules/Base/Client.ts'
import { injectable, postConstruct } from 'inversify'

@injectable()
export default class User {
	protected _id!: number

	get id() {
		return this._id
	}

	protected _outlineID!: number

	get outlineID() {
		return this._outlineID
	}

	protected _productID!: number

	get productID() {
		return this._productID
	}

	get logger() {
		return Client.logger.getSubLogger({
			name: '用户'
		})
	}

	@postConstruct()
	protected setup() {
		this._id = Number(
			document
				.querySelector('.header-nav li a')
				?.getAttribute('href')
				?.split('/')[5]
		)

		this._outlineID = window.outlineId
		this._productID = window.nowLoginProductId
	}
}
