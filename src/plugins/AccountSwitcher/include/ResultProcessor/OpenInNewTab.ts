import ResultProcessor from '@/plugins/AccountSwitcher/modules/ResultProcessor/ResultProcessor.ts'
import { injectable } from 'inversify'

@injectable()
export default class OpenInNewTab extends ResultProcessor {
	readonly id = 'open_in_new_tab'
	readonly name = '在新标签页打开'

	handle(url: string) {
		open(url)
	}
}
