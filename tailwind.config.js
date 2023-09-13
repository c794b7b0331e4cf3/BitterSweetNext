const defaultTheme = require('tailwindcss/defaultTheme')
/** @type {import('tailwindcss').Config} */

module.exports = {
	content: ['src/**/*.{html,js,ts,jsx,tsx,vue}'],
	theme: {
		extend: {
			fontFamily: {
				sans: ['Harmony Sans SC', 'Harmony Sans', ...defaultTheme.fontFamily.sans]
			}
		}
	},
	corePlugins: {
		preflight: false
	},
	plugins: []
}
