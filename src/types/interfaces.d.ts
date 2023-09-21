import { Logger } from 'tslog'
import { Construct } from '@/types/utils'
import EventBus from 'js-event-bus'

export interface Identifiable {
	readonly id: string
}

export interface Named {
	readonly name: string
}

export interface Loggable<T = unknown> {
	readonly logger: Logger<T>
}

export interface CanGenerateDataKey {
	generateDataKey(name: string): string
}

export interface MustSetup {
	#setup(...args: unknown[]): void
}

export interface HasDepends<T> {
	depends_on: Construct<T>[]
}

export interface HasEvents {
	events: EventBus
}

export interface Modular extends Identifiable {
	register(): void

	unregister(): void
}
