import Provider from '@/modules/Bootstrap/Provider.ts'
import Bundle from '@/plugins/Bundle'
import Client from '@/modules/Base/Client.ts'
import { DialogReactive } from 'naive-ui'
import Api from '@/modules/Helper/Api.ts'
import Error from '@/modules/Helper/Error.ts'
import EnableBundlePluginButton from '@/plugins/Bundle/components/EnableBundlePluginButton.vue'

export default class DisabledWarningDialogProvider extends Provider {
	protected _dialog?: DialogReactive

	setup() {
		const instance = Client.container.resolve(Bundle)

		watch(
			toRef(instance, 'state'),
			newState => {
				try {
					this._dialog?.destroy()
					this._dialog = undefined

					if (!newState) {
						Api.use(({ $dialog }) => {
							this._dialog = $dialog.warning({
								title: () => '警告',
								content: () =>
									`${instance.name} 插件已被禁用, 基础功能将不可用`,
								action: () => h(EnableBundlePluginButton),
								onAfterLeave: () => {
									this._dialog = undefined
								}
							})
						})
					}
				} catch (e) {
					Error.handle(e)
				}
			},
			{
				immediate: true
			}
		)
	}
}
