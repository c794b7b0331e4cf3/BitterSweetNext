import Registry from '@/modules/Registry/Registry.ts'
import PopupMenu from '@/modules/Menu/PopupMenu.ts'

export default class PopupMenuRegistry extends Registry<
	InstanceType<typeof PopupMenu>
> {}
