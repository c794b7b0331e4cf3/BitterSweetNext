import HomePage from '@/plugins/Bundle/components/OptionMenu/Home.vue'
import { HomeOutlined } from '@vicons/antd'
import OptionMenu from '@/modules/Menu/OptionMenu.ts'
import { injectable } from 'inversify'

@injectable()
export default class Home extends OptionMenu {
	readonly id = 'home'
	readonly name = '主页'
	readonly icon = HomeOutlined

	render() {
		return h(HomePage)
	}
}
