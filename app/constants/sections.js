import { byLanguage } from '~/utils/language';
import { SECTORS } from './wheel';

const amount = (sector) => Number.parseFloat(sector.value.replace(/[^\d.]/g, ''));

const sectorsOf = (prize) =>
	SECTORS.filter((sector) => sector.prize === prize)
		.sort((a, b) => amount(a) - amount(b))
		.map(({ value, caption }) => ({ value, caption }));

export const STEPS = byLanguage({
	uk: {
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
	},
	en: {
		kicker: 'Fair rules',
		title: 'Three steps to midnight',
		accent: 'to midnight',
		nav: 'Steps',
		step: 'Step',
		items: [
			{ title: 'Buy a ticket', text: 'A purchase from ₴500, and the wheel spins are yours', accent: 'from ₴500' },
			{ title: 'Spin the wheel', text: 'Points, spins or cashback — the pointer decides', accent: 'the pointer decides' },
			{ title: 'Catch the super sector', text: 'and take home a new smartphone', accent: 'a new smartphone' },
		],
	},
});

export const TIERS = byLanguage({
	uk: {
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
	},
	en: {
		kicker: 'Wheel tickets',
		title: 'Bigger purchase — more spins',
		accent: 'more spins',
		note: 'Every purchase is a ticket to the wheel. The bigger the receipt, the more tries.',
		noteAccent: 'the more tries',
		take: 'Get',
		items: [
			{ from: 'from ₴500', spins: 1, label: 'spin' },
			{ from: 'from ₴1000', spins: 3, label: 'spins' },
			{ from: 'from ₴1500', spins: 5, label: 'spins' },
		],
		rulesTitle: 'Rules',
		rules: ['No more than 5 spins a day', 'Unused spins burn out at midnight', 'One hour between spins'],
	},
});

export const PRIZES = byLanguage({
	uk: {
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
	},
	en: {
		kicker: 'What’s in the booth',
		title: 'Prizes that give you goosebumps',
		accent: 'goosebumps',
		super: { label: 'Super sector', title: 'New smartphone', accent: 'smartphone', text: 'One sector of twelve — and it’s yours', textAccent: 'and it’s yours' },
		facts: [
			{ value: String(SECTORS.length), text: 'sectors on the wheel' },
			{ value: String(SECTORS.filter((sector) => !sector.empty).length), text: 'of them with a prize' },
		],
		tabs: [
			{ id: 'points', label: 'Points', values: sectorsOf('points') },
			{ id: 'spins', label: 'Spins', values: sectorsOf('spins') },
			{ id: 'bonus', label: 'Bonuses', values: sectorsOf('bonus') },
		],
	},
});

const LANTERNS = [
	{ left: 25.4, top: 79.3 },
	{ left: 84.5, top: 76 },
];

export const FOOTER = byLanguage({
	uk: {
		kicker: 'Колесо не чекає',
		title: 'Опівніч уже близько',
		accent: 'близько',
		cta: 'Крутити колесо',
		note: 'Концепт промо-сторінки. Акція й призи вигадані.',
		lanterns: LANTERNS,
	},
	en: {
		kicker: 'The wheel won’t wait',
		title: 'Midnight is near',
		accent: 'near',
		cta: 'Spin the wheel',
		note: 'A promo page concept. The promo and the prizes are made up.',
		lanterns: LANTERNS,
	},
});
