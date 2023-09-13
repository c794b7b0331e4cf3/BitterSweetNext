import Provider from '@/modules/Bootstrap/Provider.ts'
import code from '@/styles/main.scss?inline'

export default class StyleProvider extends Provider {
	register() {
		const element = document.createElement('style')
		element.innerHTML = code
		document.head.appendChild(element)
	}
}
