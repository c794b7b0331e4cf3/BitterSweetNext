import User from '@/modules/App/User.ts'
import { injectable } from 'inversify'

@injectable()
export default class FakeUser extends User {
	constructor(id: number, outlineID: number, productID: number) {
		super()

		this._id = id
		this._outlineID = outlineID
		this._productID = productID
	}
}
