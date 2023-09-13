import VanillaEnhance from '@/plugins/ExperienceEnhancer/modules/Enhance/VanillaEnhance.ts'
import code from '@/plugins/ExperienceEnhancer/styles/sans.scss?inline'
import { injectable } from 'inversify'

@injectable()
export default class GlobalSansFont extends VanillaEnhance {
	readonly id = 'global_sans_font'
	readonly name = '全局 Sans 字体'

	install() {
		const element = document.createElement('style')
		element.innerHTML = code
		document.head.appendChild(element)

		this._elements.add(element)
		super.install()
	}
}
