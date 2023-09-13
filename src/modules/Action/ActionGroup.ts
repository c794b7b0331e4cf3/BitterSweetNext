import { injectable } from 'inversify'
import { Named } from '@/types/interfaces'

@injectable()
export default abstract class ActionGroup implements Named {
	abstract readonly name: string
}
