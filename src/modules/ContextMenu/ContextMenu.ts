import { Named } from '@/types/interfaces'

export type ContextMenuLike = ContextMenuItem | ContextMenuGroup

export class ContextMenuItem implements Named {
	constructor(
		readonly name: string,
		readonly callback: () => void
	) {}
}

export class ContextMenuGroup implements Named {
	constructor(
		readonly name: string,
		readonly items: ContextMenuLike[]
	) {}
}
