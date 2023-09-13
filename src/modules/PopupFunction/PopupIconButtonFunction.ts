import PopupFunction from '@/modules/PopupFunction/PopupFunction.ts'
import { Component } from 'vue'
import { MaybePromise } from '@/types/utils'
import { NButton, NIcon } from 'naive-ui'
import { injectable } from 'inversify'

@injectable()
export default abstract class PopupIconButtonFunction extends PopupFunction {
	abstract readonly icon: Component

	render() {
		return h(
			NButton,
			{
				text: true,
				onClick: () => {
					this.callback()
				}
			},
			{
				icon: () =>
					h(NIcon, {
						component: this.icon
					})
			}
		)
	}

	abstract callback(): MaybePromise<void>
}
