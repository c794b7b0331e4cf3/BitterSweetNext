import AccountSwitcher from '@/plugins/AccountSwitcher'
import Client from '@/modules/Base/Client.ts'
import { injectable } from 'inversify'
import CenterEmpty from '@/components/Shared/CenterEmpty.vue'

@injectable()
export default abstract class CaptchaResolver {
	abstract readonly id: string
	abstract readonly name: string

	get logger() {
		return Client.container
			.resolve(AccountSwitcher)
			.logger.getSubLogger({
				name: '验证码识别器'
			})
			.getSubLogger({
				name: this.name
			})
	}

	renderOption() {
		return h(CenterEmpty, null, () => '无可配置项')
	}

	abstract resolve(image: Blob): Promise<string>

	generateDataKey(key: string) {
		return `captcha_resolver.${this.id}.${key}`
	}
}
