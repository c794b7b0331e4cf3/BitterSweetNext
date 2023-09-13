import { defineConfig, loadEnv, UserConfigExport } from 'vite'
import path from 'node:path'
import fs from 'node:fs/promises'
import crypto from 'node:crypto'
import Vue from '@vitejs/plugin-vue'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { NaiveUiResolver } from 'unplugin-vue-components/resolvers'
import webExtension from '@samrum/vite-plugin-web-extension'
import { merge } from 'remeda'

// @ts-ignore
import SharedString from './src/modules/Base/SharedString'

// https://vitejs.dev/config
export default defineConfig(({ mode }) => {
	const env = loadEnv(mode, __dirname)

	function mapDomains(data: string) {
		return data.split(',').map(domain => `*://${domain}/*`)
	}

	const kgc_domains = mapDomains(env.VITE_APP_KGC_DOMAINS)
	const trusted_domains = mapDomains(env.VITE_APP_TRUSTED_DOMAINS)

	const shared = {
		icon: 'chocolate.svg',
		popup: 'src/entries/popup/index.html'
	}

	const config: UserConfigExport = {
		build: {
			minify: false,
			sourcemap: true,
			target: ['esnext']
		},
		resolve: {
			alias: {
				'@': path.resolve(__dirname, 'src')
			}
		},
		plugins: [
			Vue(),
			AutoImport({
				imports: [
					'vue',
					{
						'naive-ui': [
							'useDialog',
							'useMessage',
							'useNotification',
							'useLoadingBar'
						]
					}
				]
			}),
			Components({
				resolvers: [NaiveUiResolver()]
			}),
			webExtension({
				manifest: {
					manifest_version: 2,
					name: env.VITE_APP_NAME,
					version: env.VITE_APP_VERSION,
					icons: {
						512: shared.icon
					},
					background: {
						scripts: ['src/entries/background/main.ts'],
						persistent: true
					},
					browser_action: {
						default_popup: shared.popup
					},
					options_ui: {
						page: 'src/entries/options/index.html',
						open_in_tab: true
					},
					page_action: {
						default_icon: shared.icon,
						// @ts-ignore
						show_matches: kgc_domains
					},
					content_scripts: [
						{
							matches: kgc_domains,
							js: ['src/entries/contentScripts/primary/main.ts'],
							run_at: 'document_end',
							match_about_blank: true,
							all_frames: true
						}
					],
					permissions: [
						...trusted_domains,
						...kgc_domains,
						'storage',
						'unlimitedStorage',
						'cookies',
						'activeTab',
						'tabs'
					],
					browser_specific_settings: {
						gecko: {
							id: `${env.VITE_APP_NAME}@${env.VITE_APP_AUTHOR}.org`
						}
					}
				},
				optimizeWebAccessibleResources: true,
				useDynamicUrlWebAccessibleResources: false
			})
		]
	}

	if (mode !== 'development') {
		config.build = merge(config.build, {
			minify: 'terser',
			terserOptions: {
				compress: {
					passes: 2,
					ecma: 5
				},
				mangle: {
					toplevel: true
				},
				format: {
					comments: false
				}
			},
			cssMinify: true,
			emptyOutDir: true,
			sourcemap: false,
			rollupOptions: {
				output: {
					chunkFileNames: '[hash:64].js',
					assetFileNames: '[hash:64][extname]',
					entryFileNames: '[hash:64].js',
					manualChunks: (id: string, { getModuleInfo }) => {
						if (id.includes('node_modules') && getModuleInfo(id).isIncluded) {
							return String(id)
						}
					}
				}
			}
		})

		config.plugins.push({
			name: 'obfuscate',
			async closeBundle() {
				const base = path.join(__dirname, 'dist')

				for (const name of ['background.html', 'src/entries/contentScripts/primary/main.js', 'src/entries/popup/index.html', 'src/entries/options/index.html']) {
					const fullPath = path.join(base, name)
					const fileContentBuffer = await fs.readFile(fullPath)
					const fileContent = fileContentBuffer.toString()
					const hash = crypto.createHash('sha256').update(fileContent).digest('hex')
					const fileExt = name.split('.').at(-1)
					const newFileName = hash + '.' + fileExt
					const newFilePath = path.join(base, newFileName)
					await fs.rename(fullPath, newFilePath)
					const manifestPath = path.join(base, 'manifest.json')
					const manifestContentBuffer = await fs.readFile(manifestPath)
					const manifestContent = manifestContentBuffer.toString()
					const newManifestContent = manifestContent.replace(new RegExp(name, 'g'), newFileName)
					await fs.writeFile(manifestPath, newManifestContent)
				}

				const srcPath = path.join(base, 'src')
				await fs.rm(srcPath, {
					recursive: true
				})
			}
		})
	}

	return config
})
