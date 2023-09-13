import Menu from '@/modules/Menu/Menu.ts'
import { injectable } from 'inversify'

@injectable()
export default abstract class PopupMenu extends Menu {
	protected readonly _group = 'popup'
}
