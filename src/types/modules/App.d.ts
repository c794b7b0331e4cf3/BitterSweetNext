export type Runtime =
	| 'background'
	| 'content_script'
	| 'popup'
	| 'options'
	| 'custom'

export type LogLevel =
	| 'silly'
	| 'trace'
	| 'debug'
	| 'info'
	| 'warn'
	| 'error'
	| 'fatal'
