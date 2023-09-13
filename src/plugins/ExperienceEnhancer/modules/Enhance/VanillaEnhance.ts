import Enhance from '@/plugins/ExperienceEnhancer/modules/Enhance/Enhance.ts'

export default abstract class VanillaEnhance extends Enhance {
	protected readonly _elements = new Set<HTMLElement>()

	uninstall() {
		this._elements.forEach(element => {
			element.remove()
		})

		this._elements.clear()
		super.uninstall()
	}
}
