/// <reference types="vite/client" />

interface ImportMetaEnv {
	readonly VITE_APP_NAME: string
	readonly VITE_APP_AUTHOR: string
	readonly VITE_APP_VERSION: string
	readonly VITE_APP_TRUSTED_DOMAINS: string
	readonly VITE_APP_KGC_DOMAINS: string
}

interface ImportMeta {
	readonly env: ImportMetaEnv
}
