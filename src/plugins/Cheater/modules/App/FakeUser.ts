import User from '@/modules/App/User.ts'

export default class FakeUser extends User {
	constructor(id: number, outlineID: number, productID: number) {
		super()

		this.id = id
		this.outlineID = outlineID
		this.productID = productID
	}
}
