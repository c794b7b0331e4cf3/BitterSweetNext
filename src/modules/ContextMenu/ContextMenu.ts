export type ContextMenuLike = ContextMenuItem | ContextMenuGroup

export class ContextMenuItem {
	constructor(
		readonly name: string,
		readonly callback: () => void
	) {}
}

export class ContextMenuGroup {
	constructor(
		readonly name: string,
		readonly items: ContextMenuLike[]
	) {}
}
