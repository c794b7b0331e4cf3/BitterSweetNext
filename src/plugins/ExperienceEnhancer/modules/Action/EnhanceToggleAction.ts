import Action from '@/modules/Action/Action.ts'
import Enhance from '@/plugins/ExperienceEnhancer/modules/Enhance/Enhance.ts'
import PluginActionGroup from '@/modules/Action/PluginActionGroup.ts'
import ExperienceEnhancer from '@/plugins/ExperienceEnhancer'

export default class EnhanceToggleAction extends Action {
	readonly id: string
	readonly name: string
	readonly group = new PluginActionGroup(ExperienceEnhancer)

	constructor(protected readonly _enhance: InstanceType<typeof Enhance>) {
		super()

		this.id = _enhance.generateDataKey('toggle')
		this.name = `[增强] 切换 ${_enhance.name}`
	}

	callback() {
		toRef(this._enhance, 'state').value = !toValue(this._enhance.state)
	}
}
