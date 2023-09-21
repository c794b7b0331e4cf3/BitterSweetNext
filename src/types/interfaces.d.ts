import { Logger } from 'tslog'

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

export interface Modular extends Identifiable {
	register(): void

	unregister(): void
}
