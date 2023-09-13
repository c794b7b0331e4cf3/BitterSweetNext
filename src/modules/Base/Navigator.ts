import Storage from '@/modules/Base/Storage.ts'
import Client from '@/modules/Base/Client.ts'
import { Ref } from 'vue'
import { injectable, postConstruct } from 'inversify'
import Url from '@/modules/Helper/Url.ts'

@injectable()
export default class Navigator {
	readonly domains = computed(() => {
		return Client.env.VITE_APP_KGC_DOMAINS.split(',')
	})

	protected _suffix!: Ref<string>

	get suffix() {
		return this._suffix
	}

	generateURL(domain: string) {
		return Url.generateUsingDomain(toValue(this._suffix), domain)
	}

	generateDataKey(key: string) {
		return `navigator.${key}`
	}

	@postConstruct()
	protected setup() {
		this._suffix = Storage.sync.ref(
			this.generateDataKey('suffix'),
			'/testing/login'
		)
	}
}
