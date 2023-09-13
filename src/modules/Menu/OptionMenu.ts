import { injectable } from 'inversify'
import Menu from '@/modules/Menu/Menu.ts'

@injectable()
export default abstract class OptionMenu extends Menu {
	protected readonly _group = 'options'
}
