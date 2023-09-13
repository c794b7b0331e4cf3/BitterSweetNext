import { storage } from 'webextension-polyfill'
import { Ref } from 'vue'
import { ignorableWatch } from '@vueuse/core'

class StorageProxy {
	protected _cache = new Map<string, Ref>()
	protected _storage

	constructor(area: 'local' | 'sync' | 'managed') {
		this._storage = storage[area]
	}

	ref<T>(key: string, initialValue: T) {
		if (this._cache.has(key)) {
			return this._cache.get(key)!
		}

		const reference = ref<T>(initialValue)
		this._storage.get(key).then(data => {
			if (key in data) {
				ignoreUpdates(() => {
					reference.value = data[key]
				})
			}
		})

		const { ignoreUpdates } = ignorableWatch(
			reference,
			async value => {
				await this._storage.set({
					[key]: value
				})
			},
			{
				deep: true
			}
		)

		this._storage.onChanged.addListener(changes => {
			if (key in changes) {
				ignoreUpdates(() => {
					reference.value = changes[key].newValue
				})
			}
		})

		this._cache.set(key, reference)
		return reference
	}
}

export default class Storage {
	static local = new StorageProxy('local')
	static sync = new StorageProxy('sync')
	static managed = new StorageProxy('managed')
}
