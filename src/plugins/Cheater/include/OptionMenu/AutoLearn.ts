import OptionMenu from '@/modules/Menu/OptionMenu.ts'
import AutoLearnPage from '@/plugins/Cheater/components/AutoLearn.vue'
import { injectable } from 'inversify'
import { RobotOutlined } from '@vicons/antd'

@injectable()
export default class AutoLearn extends OptionMenu {
	readonly id = 'auto_learn'
	readonly name = '自动刷题'
	readonly icon = RobotOutlined

	render() {
		return h(AutoLearnPage)
	}
}
