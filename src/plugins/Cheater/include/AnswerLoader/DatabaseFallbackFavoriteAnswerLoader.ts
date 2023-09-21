import AnswerLoader from '@/plugins/Cheater/modules/AnswerLoader/AnswerLoader.ts'
import DatabaseAnswerLoader from '@/plugins/Cheater/include/AnswerLoader/DatabaseAnswerLoader'
import FavoriteAnswerLoader from '@/plugins/Cheater/include/AnswerLoader/FavoriteAnswerLoader'
import Client from '@/modules/Base/Client.ts'
import { injectable } from 'inversify'

@injectable()
export default class DatabaseFallbackFavoriteAnswerLoader extends AnswerLoader {
	readonly id = 'database_fallback_favorite'
	readonly name = '数据库+收藏'

	async load() {
		const databaseAnswerLoader =
			Client.container.resolve(DatabaseAnswerLoader)

		const favoriteAnswerLoader =
			Client.container.resolve(FavoriteAnswerLoader)

		databaseAnswerLoader.sections = this._sections
		const resultFromDatabase = await databaseAnswerLoader.load()

		favoriteAnswerLoader.sections = Array.from(
			databaseAnswerLoader.failedSections
		)

		const resultFromFavorite =
			databaseAnswerLoader.failedSections.size > 0
				? await favoriteAnswerLoader.load()
				: new Map()

		return new Map([
			...resultFromDatabase.entries(),
			...resultFromFavorite.entries()
		])
	}
}
