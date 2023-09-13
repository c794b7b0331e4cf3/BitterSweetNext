import Api from '@/modules/Helper/Api.ts'
import Client from '@/modules/Base/Client.ts'
import { Logger } from 'tslog'
import { LogLevel } from '@/types/modules/App'

export default class ApplicationException extends Error {
	protected _report = false

	protected _logging = {
		logger: Client.logger,
		level: <LogLevel>'error'
	}

	shouldReport() {
		this._report = true
		return this
	}

	setLogger(logger: Logger<unknown>) {
		this._logging.logger = logger
		return this
	}

	setLogLevel(level: LogLevel) {
		this._logging.level = level
		return this
	}

	handle() {
		this._logging.logger[this._logging.level](this.message)

		if (this._report) {
			Api.use(({ $message }) => {
				$message.error(this.message)
			})
		}
	}
}
