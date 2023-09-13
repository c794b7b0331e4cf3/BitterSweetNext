import { GithubOutlined } from '@vicons/antd'
import SharedString from '@/modules/Base/SharedString.ts'
import Client from '@/modules/Base/Client.ts'
import { injectable } from 'inversify'
import PopupIconLinkButtonFunction from '@/modules/PopupFunction/PopupIconLinkButtonFunction.ts'

@injectable()
export default class Github extends PopupIconLinkButtonFunction {
	readonly id = 'github'
	readonly name = 'Github'

	readonly icon = GithubOutlined
	readonly link = `${SharedString.GITHUB_PREFIX}/${Client.env.VITE_APP_AUTHOR}/${Client.env.VITE_APP_NAME}`
}
