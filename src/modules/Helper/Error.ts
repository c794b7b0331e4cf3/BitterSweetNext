import ApplicationException from '@/exceptions/ApplicationException.ts'

export default class Error {
	static handle(e: unknown) {
		if (e instanceof ApplicationException) {
			e.handle()
		}

		if (import.meta.env.DEV) {
			console.error(e)
		}
	}
}
