import { DialogApi, LoadingBarApi, MessageApi, NotificationApi } from 'naive-ui'

export default {
	$message: ref<MessageApi>(),
	$notification: ref<NotificationApi>(),
	$dialog: ref<DialogApi>(),
	$loadingBar: ref<LoadingBarApi>()
}
