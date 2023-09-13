import { MenuOutlined } from '@vicons/antd'
import Component from '@/components/Shared/Navigate.vue'
import Api from '@/modules/Helper/Api.ts'
import { injectable } from 'inversify'
import PopupIconButtonFunction from '@/modules/PopupFunction/PopupIconButtonFunction.ts'

@injectable()
export default class Navigate extends PopupIconButtonFunction {
	readonly id = 'navigator'
	readonly name = '导航器'
	readonly icon = MenuOutlined

	callback() {
		Api.use(({ $dialog }) => {
			const dialog = $dialog.create({
				showIcon: false,
				title: this.name,
				content: () =>
					h(Component, {
						onDestroy: () => {
							dialog.destroy()
						}
					})
			})
		})
	}
}
