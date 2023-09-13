import { injectable } from 'inversify'

@injectable()
export default abstract class ResultProcessor {
	abstract readonly id: string
	abstract readonly name: string

	abstract handle(url: string): void
}
