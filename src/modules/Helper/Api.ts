import { DialogApi, LoadingBarApi, MessageApi, NotificationApi } from 'naive-ui'
import Client from '@/modules/Base/Client.ts'
import SharedApi from '@/modules/Base/SharedApi.ts'

export default class Api {
	static use(
		callback: (api: {
			$message: MessageApi
			$notification: NotificationApi
			$dialog: DialogApi
			$loadingBar: LoadingBarApi
		}) => void
	) {
		function execute() {
			return callback({
				$message: toValue(SharedApi.$message)!,
				$notification: toValue(SharedApi.$notification)!,
				$dialog: toValue(SharedApi.$dialog)!,
				$loadingBar: toValue(SharedApi.$loadingBar)!
			})
		}

		if (
			!toValue(SharedApi.$message) ||
			!toValue(SharedApi.$notification) ||
			!toValue(SharedApi.$dialog) ||
			!toValue(SharedApi.$loadingBar)
		) {
			Client.events.on('api.injected', () => {
				execute()
			})
		} else {
			execute()
		}
	}
}
