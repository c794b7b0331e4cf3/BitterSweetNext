import ThemeSwitcherButton from '@/components/Shared/ThemeSwitcher.vue'
import PopupFunction from '@/modules/PopupFunction/PopupFunction.ts'
import { injectable } from 'inversify'

@injectable()
export default class ThemeSwitcher extends PopupFunction {
	readonly id = 'theme_switcher'
	readonly name = '主题切换器'

	render() {
		return h(ThemeSwitcherButton)
	}
}
