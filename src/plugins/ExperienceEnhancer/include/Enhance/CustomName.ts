import CustomNameEnhanceSettings from '@/plugins/ExperienceEnhancer/components/CustomNameEnhanceSettings.vue'
import VueEnhance from '@/plugins/ExperienceEnhancer/modules/Enhance/VueEnhance.ts'
import Storage from '@/modules/Base/Storage.ts'
import Wrapper from '@/components/Shared/Wrapper.vue'
import { NPopover, NText } from 'naive-ui'
import VueApp from '@/modules/Base/VueApp.ts'
import ApplicationException from '@/exceptions/ApplicationException.ts'
import { injectable, postConstruct } from 'inversify'
import { Ref } from 'vue'

@injectable()
export default class CustomName extends VueEnhance {
	readonly id = 'custom_name'
	readonly name = '自定义名字'
	readonly excludes = ['/testing/login']
	protected _originalHTML?: string

	protected _content!: Ref<string>

	get content() {
		return this._content
	}

	get element() {
		const selector = '#userName'
		const element = document.querySelector<HTMLElement>(selector)

		if (element === null) {
			throw new ApplicationException('元素获取失败').setLogger(
				this.logger
			)
		}

		return element
	}

	renderOption() {
		return h(CustomNameEnhanceSettings, {
			instance: this
		})
	}

	install() {
		this._originalHTML ??= this.element.innerHTML

		const app = new VueApp({
			render: () =>
				h(Wrapper, null, [
					h(
						NPopover,
						{ animated: true },
						{
							trigger: () =>
								h(
									NText,
									{ class: 'text-white cursor-pointer' },
									toValue(this._content)
								),
							default: () => this._originalHTML
						}
					)
				])
		})

		app.createNewContainer()
		app.setContainer(this.element)
		app.deploy()

		this._instances.add(app.instance)
		super.install()
	}

	uninstall() {
		super.uninstall()

		if (this._originalHTML) {
			this.element.innerHTML = this._originalHTML
		}
	}

	@postConstruct()
	protected setup() {
		super.setup()
		this._content = Storage.sync.ref(this.generateDataKey('content'), '您')
	}
}
