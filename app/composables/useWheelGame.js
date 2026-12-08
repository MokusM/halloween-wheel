import { GAME } from '~/constants/wheel';

export const useWheelGame = createSharedComposable(() => {
	const now = useNow({ scheduler: (update) => useIntervalFn(update, 250) });
	const spins = ref(GAME.start.spins);
	const used = ref(GAME.start.used);
	const spinning = ref(false);
	const nextAt = ref(0);
	const resetAt = ref(nextMidnight());
	const history = ref([...GAME.history]);

	const cooldown = computed(() => Math.max(0, Math.ceil((nextAt.value - now.value) / 1000)));
	const reset = computed(() => Math.max(0, Math.ceil((resetAt.value - now.value) / 1000)));

	const status = computed(() => {
		if (spinning.value) {
			return 'spinning';
		}
		if (used.value >= GAME.limit) {
			return 'limit';
		}
		if (!spins.value) {
			return 'empty';
		}
		return cooldown.value ? 'cooldown' : 'ready';
	});

	watch(reset, (left) => {
		if (left) {
			return;
		}
		spins.value = 0;
		used.value = 0;
		resetAt.value = nextMidnight();
	});

	const start = () => {
		if (status.value !== 'ready') {
			return false;
		}
		spinning.value = true;
		spins.value -= 1;
		used.value += 1;
		return true;
	};

	const finish = (sector) => {
		spinning.value = false;
		spins.value += sector.spins || 0;
		nextAt.value = Date.now() + GAME.cooldown * 1000;
		history.value.unshift({ time: formatTime(new Date()), text: sector.result, empty: sector.empty });
	};

	const grant = (count) => {
		spins.value += count;
	};

	const presets = {
		ready: { spins: 3, used: 2, wait: 0 },
		cooldown: { spins: 2, used: 3, wait: GAME.cooldown },
		empty: { spins: 0, used: 0, wait: 0 },
		limit: { spins: 0, used: GAME.limit, wait: 0 },
	};

	const preset = (id) => {
		if (spinning.value) {
			return;
		}
		spins.value = presets[id].spins;
		used.value = presets[id].used;
		nextAt.value = presets[id].wait ? Date.now() + presets[id].wait * 1000 : 0;
	};

	return { spins, used, cooldown, reset, status, history, start, finish, grant, preset };
});
