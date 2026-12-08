const baseURL = process.env.NUXT_APP_BASE_URL || '/';

export default defineNuxtConfig({
	compatibilityDate: '2026-12-08',
	ssr: false,
	devtools: { enabled: false },
	telemetry: false,
	modules: ['@vueuse/nuxt', '@nuxt/eslint'],
	css: [
		'@fontsource/fira-sans-condensed/500.css',
		'@fontsource/fira-sans-condensed/600.css',
		'@fontsource/fira-sans-condensed/700.css',
		'@fontsource/fira-sans-condensed/800.css',
		'@fontsource/fira-sans-condensed/900.css',
		'@fontsource/old-standard-tt/700.css',
		'~/assets/scss/main.scss',
	],
	app: {
		baseURL,
		head: {
			htmlAttrs: { lang: 'uk' },
			title: 'Midnight Wheel — колесо опівнічного ярмарку',
			meta: [
				{ charset: 'utf-8' },
				{ name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
				{ name: 'theme-color', content: '#090b1a' },
				{ name: 'description', content: 'Геловінська промо-сторінка з колесом фортуни: концепт на Nuxt, GSAP і PixiJS.' },
			],
			style: [{ innerHTML: 'html,body{background:#090b1a}' }],
		},
	},
	vite: {
		css: {
			preprocessorOptions: {
				scss: {
					additionalData: '@use "~/assets/scss/helpers" as *;\n',
				},
			},
		},
		build: {
			assetsInlineLimit: 0,
		},
	},
	devServer: {
		port: 5193,
	},
});
