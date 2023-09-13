import Client from '@/modules/Base/Client.ts'
import VueApp from '@/modules/Base/VueApp.ts'
import AppComponent from '@/components/App.vue'
import Error from '@/modules/Helper/Error.ts'
import Bootstrap from '@/modules/Base/Bootstrap.ts'

try {
	await Bootstrap.loadProviders()
	Client.runtime = 'options'

	new VueApp(AppComponent).deployToDocument()

	Client.router.push({
		name: 'options'
	})
} catch (e) {
	Error.handle(e)
}
