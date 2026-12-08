<template>
	<section id="wheel" ref="root" class="wheel" :class="{ 'wheel--ready': ready }">
		<PixiScene ref="view" :create="createWheelScene" :options="() => ({ slot, onResult: land })" @ready="ready = true" />
		<div class="wheel__shade"></div>
		<div class="wheel__inner">
			<div class="wheel__info" data-reveal>
				<PosterTitle class="wheel__title" :text="WHEEL.title" :accent="WHEEL.accent" :kicker="WHEEL.kicker" />
				<p class="wheel__lead"><AccentText :text="WHEEL.lead" :accent="WHEEL.leadAccent" /></p>
				<dl class="wheel__stats">
					<div class="wheel__stat">
						<dt>{{ WHEEL.spins }}</dt>
						<dd :key="bump" :class="{ wheel__bump: bump }">{{ game.spins }}</dd>
					</div>
					<div class="wheel__stat">
						<dt>{{ WHEEL.used }}</dt>
						<dd>{{ game.used }}/{{ GAME.limit }}</dd>
					</div>
				</dl>
			</div>
			<div ref="slot" class="wheel__slot"></div>
			<div class="wheel__panel" data-reveal>
				<p class="wheel__status" aria-live="polite">{{ WHEEL.status[game.status] }}</p>
				<p v-if="game.status === 'cooldown'" class="wheel__timer">{{ formatClock(game.cooldown) }}</p>
				<TicketButton v-if="game.status === 'empty'" class="wheel__action" href="#tiers">{{ WHEEL.more }}</TicketButton>
				<TicketButton v-else class="wheel__action" :disabled="game.status !== 'ready'" @click="spin">{{ WHEEL.spin }}</TicketButton>
				<p class="wheel__reset">
					{{ WHEEL.reset }}
					<b>{{ formatClock(game.reset, true) }}</b>
				</p>
				<button class="wheel__history" type="button" @click="history = true">{{ WHEEL.history }}</button>
			</div>
		</div>
		<div class="wheel__demo">
			<span>{{ WHEEL.demo }}:</span>
			<button v-for="item in WHEEL.presets" :key="item.id" type="button" @click="game.preset(item.id)">{{ item.label }}</button>
			<span class="wheel__note">{{ WHEEL.demoNote }}</span>
		</div>
		<PrizeModal :sector="prize" @close="close" />
		<HistoryModal :open="history" :items="game.history" @close="history = false" />
	</section>
</template>

<script setup>
import { GAME, WHEEL } from '~/constants/wheel';
import { createWheelScene } from '~/scene/createWheelScene';

const game = reactive(useWheelGame());
const root = ref(null);
const view = ref(null);
const slot = ref(null);
const ready = ref(false);
const prize = ref(null);
const history = ref(false);
const bump = ref(0);
const motion = usePreferredReducedMotion();
let entered = false;

const enter = () => {
	entered = true;
	view.value?.scene?.enter();
};

useReveal(root, enter);

watch(ready, () => {
	if (entered) {
		view.value.scene.enter();
	}
});

watch(
	() => game.spins,
	(now, before) => {
		if (now > before) {
			bump.value += 1;
		}
	},
);

const spin = () => {
	if (game.start()) {
		view.value.scene.spin();
	}
};

const land = (sector) => {
	game.finish(sector);
	setTimeout(
		() => {
			prize.value = sector;
		},
		motion.value === 'reduce' ? 0 : sector.empty ? 700 : 1400,
	);
};

const close = () => {
	prize.value = null;
	view.value.scene.release();
};
</script>

<style scoped lang="scss">
.wheel {
	--slot: min(78svh, 44vw);

	position: relative;
	height: 100svh;
	min-height: 620px;
	overflow: hidden;
	background: $night;
	font-size: max(12px, calc(var(--slot) / 42));

	@include stacked {
		--slot: min(92vw, 50svh);

		height: auto;
		min-height: 100svh;
		font-size: clamp(13px, 3.9vw, 20px);
	}
}

.wheel__shade {
	position: absolute;
	inset: 0;
	background:
		linear-gradient(180deg, $night 0%, rgba($night, 0) 14%, rgba($night, 0) 84%, $night 100%),
		linear-gradient(90deg, rgba($night, 0.72) 0%, rgba($night, 0) 30%, rgba($night, 0) 70%, rgba($night, 0.72) 100%);
	pointer-events: none;

	@include stacked {
		background:
			linear-gradient(180deg, $night 0%, rgba($night, 0.6) 20%, rgba($night, 0) 34%, rgba($night, 0) 62%, rgba($night, 0.7) 78%, $night 100%);
	}
}

.wheel__inner {
	position: relative;
	display: grid;
	grid-template-columns: 1fr var(--slot) 1fr;
	align-items: center;
	height: 100%;
	opacity: 0;
	transition: opacity 0.4s;

	.wheel--ready & {
		opacity: 1;
	}

	@include stacked {
		display: flex;
		flex-direction: column;
		padding: 3.4em 0 5.4em;
	}
}

.wheel__slot {
	width: var(--slot);
	aspect-ratio: 1;
}

.wheel__info,
.wheel__panel {
	display: flex;
	flex-direction: column;
	align-items: center;
	padding: 0 1.2em;
	text-align: center;
}

.wheel__title {
	max-width: 6em;
	font-size: 3.5em;

	@include stacked {
		max-width: none;
		font-size: 2.6em;
	}
}

.wheel__lead {
	max-width: 13em;
	margin-top: 0.8em;
	font-size: 1.3em;
	font-weight: 600;
	text-shadow: 0 2px 12px rgba(0, 0, 0, 0.8);

	@include stacked {
		display: none;
	}
}

.wheel__stats {
	display: flex;
	gap: 1.6em;
	margin-top: 1.8em;

	@include stacked {
		margin-top: 0.9em;
	}
}

.wheel__stat {
	display: flex;
	flex-direction: column-reverse;
	align-items: center;
	max-width: 7em;

	dt {
		color: $muted;
		font-size: 0.95em;
		font-weight: 600;
		line-height: 1.15;
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	dd {
		@include numeral;

		font-size: 4.4em;
		line-height: 1;

		@include stacked {
			font-size: 2.6em;
		}
	}
}

.wheel__bump {
	animation: wheel-bump 0.9s cubic-bezier(0.2, 1.6, 0.4, 1);
}

@keyframes wheel-bump {
	0% {
		color: $emerald;
		transform: scale(1.6);
	}

	100% {
		transform: scale(1);
	}
}

.wheel__status {
	color: $cream;
	font-size: 1.3em;
	font-weight: 700;
	letter-spacing: 0.08em;
	text-transform: uppercase;
	text-shadow: 0 2px 12px rgba(0, 0, 0, 0.8);
}

.wheel__timer {
	@include numeral(#8affcd);

	font-size: 4.6em;
	line-height: 1.05;

	@include stacked {
		font-size: 3em;
	}
}

.wheel__action {
	margin-top: 1.2em;
	font-size: 1.15em;

	@include stacked {
		margin-top: 0.8em;
	}
}

.wheel__reset {
	margin-top: 1.6em;
	color: $muted;
	font-weight: 600;
	letter-spacing: 0.06em;
	text-transform: uppercase;

	b {
		display: block;
		color: $bone;
		font-size: 1.9em;
		font-weight: 800;
		font-variant-numeric: tabular-nums;
	}

	@include stacked {
		margin-top: 1em;

		b {
			display: inline;
			margin-left: 0.3em;
			font-size: 1.2em;
		}
	}
}

.wheel__history {
	margin-top: 1em;
	padding: 0;
	border: 0;
	background: none;
	color: $bone;
	font-size: 1.1em;
	font-weight: 600;
	letter-spacing: 0.04em;
	text-decoration: underline;
	text-underline-offset: 0.22em;
	cursor: pointer;
	transition: color 0.2s;

	&:hover {
		color: $emerald;
	}

	&:focus-visible {
		outline: 2px solid $emerald;
		outline-offset: 0.3em;
	}
}

.wheel__demo {
	position: absolute;
	right: 0;
	bottom: 1.1em;
	left: 0;
	display: flex;
	flex-wrap: wrap;
	gap: 0.4em 0.9em;
	align-items: center;
	justify-content: center;
	padding: 0 1em;
	color: $muted;
	font-size: max(12px, 0.8em);
	letter-spacing: 0.04em;

	button {
		padding: 0.15em 0.7em;
		border: 1px solid rgba($muted, 0.5);
		border-radius: 0.2em;
		background: rgba($night, 0.6);
		color: $bone;
		cursor: pointer;
		transition:
			border-color 0.2s,
			color 0.2s;

		&:hover {
			border-color: $emerald;
			color: $emerald;
		}

		&:focus-visible {
			outline: 2px solid $emerald;
			outline-offset: 2px;
		}
	}
}

.wheel__note {
	opacity: 0.75;

	@include stacked {
		display: none;
	}
}

@media (prefers-reduced-motion: reduce) {
	.wheel__bump {
		animation: none;
	}

	.wheel__inner,
	.wheel__history,
	.wheel__demo button {
		transition: none;
	}
}
</style>
