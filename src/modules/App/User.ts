import Client from '@/modules/Base/Client.ts'

export default class User {
	static id
	static outlineID
	static productID

	static {
		this.id = Number(
			document
				.querySelector('.header-nav li a')
				?.getAttribute('href')
				?.split('/')[5]
		)

		this.outlineID = window.outlineId
		this.productID = window.nowLoginProductId
	}

	static get logger() {
		return Client.logger.getSubLogger({
			name: '用户'
		})
	}
}
