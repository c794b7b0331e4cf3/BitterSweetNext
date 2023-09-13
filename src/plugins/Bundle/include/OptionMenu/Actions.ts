import ActionsPage from '@/plugins/Bundle/components/OptionMenu/Actions.vue'
import { Box } from '@vicons/tabler'
import OptionMenu from '@/modules/Menu/OptionMenu.ts'
import { injectable } from 'inversify'

@injectable()
export default class Actions extends OptionMenu {
	readonly id = 'actions'
	readonly name = '操作'
	readonly icon = Box

	render() {
		return h(ActionsPage)
	}
}
