import Client from '@/modules/Base/Client.ts'
import { injectable } from 'inversify'

@injectable()
export default class User {
	readonly id
	readonly outlineID
	readonly productID

	constructor() {
		this.id = Number(
			document
				.querySelector('.header-nav li a')
				?.getAttribute('href')
				?.split('/')[5]
		)

		this.outlineID = window.outlineId
		this.productID = window.nowLoginProductId
	}

	get logger() {
		return Client.logger.getSubLogger({
			name: '用户'
		})
	}
}
