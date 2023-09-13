import ResultProcessor from '@/plugins/AccountSwitcher/modules/ResultProcessor/ResultProcessor.ts'
import { injectable } from 'inversify'

@injectable()
export default class OpenInCurrentTab extends ResultProcessor {
	readonly id = 'open_in_current_tab'
	readonly name = '在当前标签页打开'

	handle(url: string) {
		location.href = url
	}
}
