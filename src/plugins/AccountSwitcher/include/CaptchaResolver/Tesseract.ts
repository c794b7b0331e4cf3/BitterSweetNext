import { injectable } from 'inversify'
import CaptchaResolver from '@/plugins/AccountSwitcher/modules/CaptchaResolver/CaptchaResolver'
import { createWorker } from 'tesseract.js'

@injectable()
export default class Tesseract extends CaptchaResolver {
	readonly id = 'tesseract'
	readonly name = 'Tesseract'

	async resolve(image: Blob) {
		const worker = await createWorker()

		return await worker.recognize(image).then(result => {
			return result.data.text.trim()
		})
	}
}
