import VanillaEnhance from '@/plugins/ExperienceEnhancer/modules/Enhance/VanillaEnhance.ts'
import { App, WatchStopHandle } from 'vue'

export default abstract class VueEnhance extends VanillaEnhance {
	protected readonly _instances = new Set<App>()
	protected readonly _watchers = new Set<WatchStopHandle>()

	uninstall() {
		this._watchers.forEach(stopWatch => {
			stopWatch()
		})

		this._instances.forEach(instance => {
			instance.unmount()
		})

		super.uninstall()
	}
}
