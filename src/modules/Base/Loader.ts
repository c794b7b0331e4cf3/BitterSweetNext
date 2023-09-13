import Client from '@/modules/Base/Client.ts'
import ApplicationException from '@/exceptions/ApplicationException.ts'

export default class Loader<TBase extends { depends_on: (new () => TBase)[] }> {
	constructor(protected readonly _classes: TBase[]) {}

	get logger() {
		return Client.logger.getSubLogger({
			name: '加载器'
		})
	}

	resolve() {
		const visited = new Set<TBase>()
		const sorted = new Set<TBase>()

		const dfs = (cls: TBase) => {
			visited.add(cls)

			for (const dep of cls.depends_on ?? []) {
				const instance = this._classes.find(item => item instanceof dep)

				if (instance === undefined) {
					throw new ApplicationException(
						`依赖项 ${dep.name} 不存在`
					).setLogger(this.logger)
				}

				if (!visited.has(instance)) {
					dfs(instance)
					continue
				}

				if (!sorted.has(instance)) {
					throw new ApplicationException('存在循环依赖').setLogger(
						this.logger
					)
				}
			}

			sorted.add(cls)
		}

		for (const cls of this._classes) {
			if (!visited.has(cls)) {
				dfs(cls)
			}
		}

		return sorted
	}
}
