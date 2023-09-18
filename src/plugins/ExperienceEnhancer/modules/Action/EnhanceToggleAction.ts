import Action from '@/modules/Action/Action.ts'
import Enhance from '@/plugins/ExperienceEnhancer/modules/Enhance/Enhance.ts'
import ExperienceEnhancer from '@/plugins/ExperienceEnhancer'
import ActionGroup from '@/modules/Action/ActionGroup.ts'

export default class EnhanceToggleAction extends Action {
	readonly id: string
	readonly name: string
	readonly group = ActionGroup.createUsingPlugin(ExperienceEnhancer)

	constructor(protected readonly _enhance: InstanceType<typeof Enhance>) {
		super()

		this.id = _enhance.generateDataKey('toggle')
		this.name = `[增强] 切换 ${_enhance.name}`
	}

	callback() {
		toRef(this._enhance, 'state').value = !toValue(this._enhance.state)
	}
}
