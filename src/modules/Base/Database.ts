import Dexie, { Table } from 'dexie'
import { Question } from '@/types/models'
import Client from '@/modules/Base/Client.ts'

export default class Database extends Dexie {
	questions!: Table<Partial<Question>>

	constructor() {
		super(Client.env.VITE_APP_NAME, {
			autoOpen: true,
			allowEmptyDB: true,
			indexedDB: indexedDB
		})

		this.version(2).stores({
			questions: '++id, options, &question_id, &relative_path, *answers'
		})
	}
}
