import PopupFunction from '@/modules/PopupFunction/PopupFunction.ts'
import { Component } from 'vue'
import { NButton, NIcon } from 'naive-ui'
import { injectable } from 'inversify'

@injectable()
export default abstract class PopupIconLinkButtonFunction extends PopupFunction {
	abstract readonly icon: Component
	abstract readonly link: string

	render() {
		return h(
			NButton,
			{
				text: true,
				tag: 'a',
				href: this.link
			},
			{
				icon: () =>
					h(NIcon, {
						component: this.icon
					})
			}
		)
	}
}
