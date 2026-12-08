export const SECTORS = [
	{ kind: 'plum', value: '100', caption: 'балів', result: '100 балів', prize: 'points' },
	{ kind: 'night', value: '1', caption: 'спін', result: 'ще один спін', spins: 1, prize: 'spins' },
	{ kind: 'amber', value: '×2', caption: 'до балів', result: 'подвоєння балів', prize: 'bonus' },
	{ kind: 'boo', value: 'БУ!', caption: 'порожньо', result: 'Цього разу без призу', empty: true },
	{ kind: 'plum', value: '300', caption: 'балів', result: '300 балів', prize: 'points' },
	{ kind: 'night', value: '3', caption: 'спіни', result: '3 спіни', spins: 3, prize: 'spins' },
	{ kind: 'super', value: 'СУПЕР', caption: 'приз', size: 46, result: 'суперприз', prize: 'super' },
	{ kind: 'night', value: '25', caption: 'балів', result: '25 балів', prize: 'points' },
	{ kind: 'amber', value: '50%', caption: 'кешбек', size: 54, result: 'кешбек 50%', prize: 'bonus' },
	{ kind: 'boo', value: 'БУ!', caption: 'порожньо', result: 'Цього разу без призу', empty: true },
	{ kind: 'plum', value: '50', caption: 'балів', result: '50 балів', prize: 'points' },
	{ kind: 'night', value: '5', caption: 'спінів', result: '5 спінів', spins: 5, prize: 'spins' },
];

export const SECTOR_STYLES = {
	plum: { fill: 0x5a1c4c, text: 0xf6e3b4, caption: 0xd9a8c8 },
	night: { fill: 0x1c1a42, text: 0xf6e3b4, caption: 0x9c9ad6 },
	amber: { fill: 0xc8742a, text: 0x23102a, caption: 0x4a2214 },
	super: { fill: 0x0f7d55, text: 0xffe9a8, caption: 0xb9ffdc },
	boo: { fill: 0x0c0a15, text: 0xcfc6b0, caption: 0x6f6a80 },
};

export const GAME = {
	limit: 5,
	cooldown: 20,
	start: { spins: 3, used: 2 },
	history: [
		{ time: '00:41', text: '100 балів' },
		{ time: '00:07', text: 'Цього разу без призу', empty: true },
	],
};

export const WHEEL = {
	kicker: 'Ваш хід',
	title: 'Опівнічне колесо',
	accent: 'колесо',
	lead: 'Стрілка вже чекає. Тисніть «Крутити» — і ніч покаже ваш приз.',
	leadAccent: '«Крутити»',
	spins: 'Залишилось спінів',
	used: 'Використано сьогодні',
	reset: 'До оновлення спінів',
	history: 'Історія спінів',
	historyEmpty: 'Ви ще не крутили колесо',
	spin: 'Крутити',
	more: 'Отримати спіни',
	status: {
		ready: 'Колесо чекає на вас',
		spinning: 'Колесо крутиться…',
		cooldown: 'До наступного спіна',
		empty: 'Спіни закінчились',
		limit: 'Ліміт на сьогодні вичерпано',
	},
	demo: 'Демо-стани',
	demoNote: 'У демо пауза між спінами — 20 секунд',
	presets: [
		{ id: 'ready', label: 'Є спіни' },
		{ id: 'cooldown', label: 'Таймер' },
		{ id: 'empty', label: 'Спінів немає' },
		{ id: 'limit', label: 'Ліміт' },
	],
};
