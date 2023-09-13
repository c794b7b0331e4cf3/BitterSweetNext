import Storage from '@/modules/Base/Storage.ts'
import axios from 'axios'
import AutoVerifyApiCaptchaResolverSettings
	from '@/plugins/AccountSwitcher/components/AutoVerifyApiCaptchaResolverSettings.vue'
import CaptchaResolver from '@/plugins/AccountSwitcher/modules/CaptchaResolver/CaptchaResolver.ts'
import Base64 from '@/plugins/AccountSwitcher/modules/Helper/Base64.ts'
import ApplicationException from '@/exceptions/ApplicationException.ts'
import { injectable, postConstruct } from 'inversify'
import { Ref } from 'vue'
import Url from '@/modules/Helper/Url.ts'

@injectable()
export default class AutoVerifyApi extends CaptchaResolver {
	readonly id = 'auto_verify_api'
	readonly name = 'AutoVerify Api'

	protected _domain!: Ref<string>

	get domain() {
		return this._domain
	}

	renderOption() {
		return h(AutoVerifyApiCaptchaResolverSettings, {
			instance: this
		})
	}

	async resolve(image: Blob) {
		const base64URL = await Base64.convertFromBlob(image)

		const response = await axios.post<{
			msg: string
			status: number
		}>(
			Url.generateUsingDomain('/api', toValue(this._domain)),
			{
				data: base64URL.split(',').at(-1)
			},
			{
				withCredentials: true
			}
		)

		if (response.data.status !== 200) {
			throw new ApplicationException(
				`识别出错: ${response.data.status} ${response.data.msg}`
			).setLogger(this.logger)
		}

		return response.data.msg
	}

	@postConstruct()
	protected setup() {
		this._domain = Storage.sync.ref(
			this.generateDataKey('domain'),
			'autoverify.pythonanywhere.com'
		)
	}
}
