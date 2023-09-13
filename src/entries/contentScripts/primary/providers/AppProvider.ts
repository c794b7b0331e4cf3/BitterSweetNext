import Provider from '@/modules/Bootstrap/Provider.ts'
import VueApp from '@/modules/Base/VueApp.ts'
import Wrapper from '@/components/Shared/Wrapper.vue'

export default class AppProvider extends Provider {
	register() {
		new VueApp(Wrapper).deployToDocument()
	}
}
