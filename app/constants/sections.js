import { SECTORS } from './wheel';

const amount = (sector) => Number.parseFloat(sector.value.replace(/[^\d.]/g, ''));

const sectorsOf = (prize) =>
	SECTORS.filter((sector) => sector.prize === prize)
		.sort((a, b) => amount(a) - amount(b))
		.map(({ value, caption }) => ({ value, caption }));

export const STEPS = {
	kicker: 'Правила ярмарку',
	title: 'Три кроки до опівночі',
	accent: 'до опівночі',
	nav: 'Кроки',
	step: 'Крок',
	items: [
		{ title: 'Купіть квиток', text: 'Покупка від 500 ₴ — і спіни колеса ваші', accent: 'від 500 ₴' },
		{ title: 'Крутіть колесо', text: 'Бали, спіни чи кешбек — вирішить стрілка', accent: 'вирішить стрілка' },
		{ title: 'Ловіть суперсектор', text: 'і забирайте новий смартфон', accent: 'новий смартфон' },
	],
};

export const TIERS = {
	kicker: 'Квитки на колесо',
	title: 'Більша покупка — більше спінів',
	accent: 'більше спінів',
	note: 'Кожна покупка — квиток до колеса. Що більший чек, то більше спроб.',
	noteAccent: 'більше спроб',
	take: 'Отримати',
	items: [
		{ from: 'від 500 ₴', spins: 1, label: 'спін' },
		{ from: 'від 1000 ₴', spins: 3, label: 'спіни' },
		{ from: 'від 1500 ₴', spins: 5, label: 'спінів' },
	],
	rulesTitle: 'Правила',
	rules: ['Не більше 5 спінів на день', 'Невикористані спіни згорають опівночі', 'Між спінами — одна година'],
};

export const PRIZES = {
	kicker: 'Що в ятці',
	title: 'Призи, від яких мурашки',
	accent: 'мурашки',
	super: { label: 'Суперсектор', title: 'Новий смартфон', accent: 'смартфон', text: 'Один сектор із дванадцяти — і він ваш', textAccent: 'і він ваш' },
	facts: [
		{ value: String(SECTORS.length), text: 'секторів на колесі' },
		{ value: String(SECTORS.filter((sector) => !sector.empty).length), text: 'із них — із призом' },
	],
	tabs: [
		{ id: 'points', label: 'Бали', values: sectorsOf('points') },
		{ id: 'spins', label: 'Спіни', values: sectorsOf('spins') },
		{ id: 'bonus', label: 'Бонуси', values: sectorsOf('bonus') },
	],
};

export const FOOTER = {
	kicker: 'Колесо не чекає',
	title: 'Опівніч уже близько',
	accent: 'близько',
	cta: 'Крутити колесо',
	note: 'Концепт промо-сторінки. Акція й призи вигадані.',
	lanterns: [
		{ left: 25.4, top: 79.3 },
		{ left: 84.5, top: 76 },
	],
};
