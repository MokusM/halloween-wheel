import { byLanguage } from '~/utils/language';

export const HERO = byLanguage({
	uk: {
		crumbs: ['Акції', 'Midnight Wheel'],
		crumbsLabel: 'Навігація сторінкою',
		title: 'Midnight Wheel',
		lead: 'Крутіть колесо опівночі й вигравайте — якщо наважитесь!',
		leadAccent: 'якщо наважитесь!',
		cta: 'Взяти участь',
		rules: 'Правила',
		language: { short: 'EN', label: 'English version', href: '?lang=en', lang: 'en' },
	},
	en: {
		crumbs: ['Promos', 'Midnight Wheel'],
		crumbsLabel: 'Breadcrumbs',
		title: 'Midnight Wheel',
		lead: 'Spin the wheel at midnight and win — if you dare!',
		leadAccent: 'if you dare!',
		cta: 'Join in',
		rules: 'Rules',
		language: { short: 'UA', label: 'Українська версія', href: '?lang=uk', lang: 'uk' },
	},
});

export const META = byLanguage({
	uk: {
		title: 'Midnight Wheel — колесо опівнічного ярмарку',
		description: 'Геловінська промо-сторінка з колесом фортуни: концепт на Nuxt, GSAP і PixiJS.',
	},
	en: {
		title: 'Midnight Wheel — the wheel of the midnight fair',
		description: 'A Halloween promo page with a wheel of fortune: a concept built with Nuxt, GSAP and PixiJS.',
	},
});

export const PRIZE = byLanguage({
	uk: {
		won: 'Вам випало',
		empty: 'Не пощастило',
		take: 'Забрати',
		close: 'Закрити',
	},
	en: {
		won: 'You got',
		empty: 'No luck',
		take: 'Claim',
		close: 'Close',
	},
});
