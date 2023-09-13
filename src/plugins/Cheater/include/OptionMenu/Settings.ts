import OptionMenu from '@/modules/Menu/OptionMenu.ts'
import PluginOption from '@/components/Shared/PluginOption.vue'
import Client from '@/modules/Base/Client.ts'
import Cheater from '@/plugins/Cheater'
import { injectable } from 'inversify'
import { SettingOutlined } from '@vicons/antd'

@injectable()
export default class Settings extends OptionMenu {
	readonly id = 'settings'
	readonly name = '设置'
	readonly icon = SettingOutlined

	render() {
		return h(PluginOption, {
			instance: Client.container.resolve(Cheater)
		})
	}
}
