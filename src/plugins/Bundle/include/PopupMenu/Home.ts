import PopupMenu from '@/modules/Menu/PopupMenu.ts'
import { HomeOutlined } from '@vicons/antd'
import HomePage from '@/plugins/Bundle/components/PopupMenu/Home.vue'
import { injectable } from 'inversify'

@injectable()
export default class Home extends PopupMenu {
	readonly id = 'home'
	readonly name = '主页'
	readonly icon = HomeOutlined

	render() {
		return h(HomePage)
	}
}
