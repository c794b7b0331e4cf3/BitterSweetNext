import VanillaEnhance from '@/plugins/ExperienceEnhancer/modules/Enhance/VanillaEnhance.ts'
import { toValue } from '@vueuse/core'
import Storage from '@/modules/Base/Storage.ts'
import CustomTestSettings from '@/plugins/ExperienceEnhancer/components/CustomTestSettings.vue'
import { NButton, NInputNumber } from 'naive-ui'
import Api from '@/modules/Helper/Api.ts'
import ApplicationException from '@/exceptions/ApplicationException.ts'
import { injectable, postConstruct } from 'inversify'
import { Ref } from 'vue'

@injectable()
export default class CustomTest extends VanillaEnhance {
	readonly id = 'custom_test'
	readonly name = '自定义测试'
	readonly matches = ['/testing/index']

	protected _ctrlKey!: Ref<boolean>

	get ctrlKey() {
		return this._ctrlKey
	}

	protected _shiftKey!: Ref<boolean>

	get shiftKey() {
		return this._shiftKey
	}

	protected _altKey!: Ref<boolean>

	get altKey() {
		return this._altKey
	}

	protected _metaKey!: Ref<boolean>

	get metaKey() {
		return this._metaKey
	}

	renderOption() {
		return h(CustomTestSettings, {
			instance: this
		})
	}

	install() {
		document
			.querySelectorAll<HTMLElement>('.goto_test')
			.forEach(element => {
				element.addEventListener('click', event => {
					if (
						(toValue(this._ctrlKey) && !event.ctrlKey) ||
						(toValue(this._shiftKey) && !event.shiftKey) ||
						(toValue(this._altKey) && !event.altKey) ||
						(toValue(this._metaKey) && !event.metaKey)
					) {
						this.logger.info('不满足激活条件')
						return
					}

					event.preventDefault()
					event.stopPropagation()
					event.stopImmediatePropagation()

					document
						.querySelector<HTMLElement>('#testDialog #closeBtn')
						?.click()

					const attribute = this._computeAttributeName(element)
					const code = ref<number>()

					Api.use(({ $dialog }) => {
						const dialog = $dialog.create({
							title: this.name,
							showIcon: false,
							content: () =>
								h(NInputNumber, {
									placeholder: element
										.getAttribute(attribute)
										?.split('/')
										.at(-1),
									value: toValue(code),
									onUpdateValue: newCode => {
										code.value = newCode ?? -1
									}
								}),
							action: () =>
								h(
									NButton,
									{
										onClick: () => {
											const codeValue = toValue(code)

											if (codeValue === undefined) {
												throw new ApplicationException(
													'请输入 ID'
												)
													.setLogger(this.logger)
													.shouldReport()
											}

											this._open(element, codeValue)
											dialog.destroy()
										}
									},
									() => '打开'
								)
						})
					})
				})
			})

		super.install()
	}

	@postConstruct()
	protected setup() {
		super.setup()
		this._ctrlKey = Storage.sync.ref(this.generateDataKey('ctrlKey'), true)
		this._shiftKey = Storage.sync.ref(
			this.generateDataKey('shiftKey'),
			false
		)
		this._altKey = Storage.sync.ref(this.generateDataKey('altKey'), false)
		this._metaKey = Storage.sync.ref(this.generateDataKey('metaKey'), false)
	}

	protected _computeAttributeName(element: HTMLElement) {
		return element.id === 'testDialogData' ? 'data' : 'href'
	}

	protected _open(element: HTMLElement, code: number) {
		const attribute = this._computeAttributeName(element)
		const original = element.getAttribute(attribute)

		if (!original) {
			throw new ApplicationException('原链接获取失败').setLogger(
				this.logger
			)
		}

		const newValue = original.replace(/\d+(?!.*\d)/, code.toString())
		element.setAttribute(attribute, newValue)
		element.click()

		if (attribute !== 'data') {
			element.setAttribute(attribute, original)
		}
	}
}
