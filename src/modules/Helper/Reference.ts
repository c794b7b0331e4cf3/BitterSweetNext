import { Ref } from 'vue'
import { watchIgnorable } from '@vueuse/core'

export default class Reference {
	static bind<T>(source: Ref<T>, target: Ref<T>) {
		const { stop: stopSourceWatch, ignoreUpdates: ignoreSourceUpdate } =
			watchIgnorable(source, value => {
				ignoreTargetUpdate(() => {
					target.value = value
				})
			})

		const { stop: stopTargetWatch, ignoreUpdates: ignoreTargetUpdate } =
			watchIgnorable(target, value => {
				ignoreSourceUpdate(() => {
					source.value = value
				})
			})

		return [stopSourceWatch, stopTargetWatch]
	}
}
