<template>
	<SectionShell id="tiers" :title="TIERS.title" :accent="TIERS.accent" :kicker="TIERS.kicker" :note="TIERS.note" :note-accent="TIERS.noteAccent" :plate="plate" :plate-small="plateSmall">
		<ul class="tiers">
			<li v-for="(item, index) in TIERS.items" :key="item.from" class="tiers__item" data-reveal="tilt" @pointermove="light">
				<span class="tiers__light"></span>
				<img class="tiers__image" :class="`tiers__image--${index + 1}`" :src="images[index]" alt="" loading="lazy" />
				<p class="tiers__from">{{ item.from }}</p>
				<p class="tiers__spins">
					<b>{{ item.spins }}</b>
					{{ item.label }}
				</p>
				<TicketButton class="tiers__action" @click="take(index)">{{ TIERS.take }}</TicketButton>
				<span v-if="added && added.index === index" :key="added.key" class="tiers__added" role="status">+{{ item.spins }} {{ item.label }}</span>
			</li>
		</ul>
		<div id="rules" class="tiers__rules" data-reveal>
			<h3 class="tiers__heading">{{ TIERS.rulesTitle }}</h3>
			<ul class="tiers__list">
				<li v-for="rule in TIERS.rules" :key="rule">{{ rule }}</li>
			</ul>
		</div>
	</SectionShell>
</template>

<script setup>
import plateSmall from '~/assets/img/alley-small.webp';
import plate from '~/assets/img/alley.webp';
import first from '~/assets/img/tier-1.webp';
import second from '~/assets/img/tier-2.webp';
import third from '~/assets/img/tier-3.webp';
import { TIERS } from '~/constants/sections';

const images = [first, second, third];
const game = useWheelGame();
const added = ref(null);
const motion = usePreferredReducedMotion();

const { start: travel, isPending } = useTimeoutFn(() => document.getElementById('wheel').scrollIntoView(), 1000, { immediate: false });

const take = (index) => {
	if (isPending.value) {
		return;
	}
	game.grant(TIERS.items[index].spins);
	added.value = { index, key: Date.now() };
	travel();
};

const light = (event) => {
	if (motion.value === 'reduce') {
		return;
	}
	const box = event.currentTarget.getBoundingClientRect();
	event.currentTarget.style.setProperty('--x', `${event.clientX - box.left}px`);
	event.currentTarget.style.setProperty('--y', `${event.clientY - box.top}px`);
};
</script>

<style scoped lang="scss">
.tiers {
	display: grid;
	grid-template-columns: repeat(3, 1fr);
	gap: 1.6em;
	width: min(100%, 62em);
	margin-top: 5.2em;

	@include narrow {
		grid-template-columns: 1fr;
		gap: 4.4em;
		width: min(100%, 20em);
		margin-top: 4.6em;
	}
}

.tiers__item {
	@include poster;

	position: relative;
	isolation: isolate;
	display: flex;
	flex-direction: column;
	align-items: center;
	padding: 0 1.4em 2em;
	transition:
		translate 0.35s cubic-bezier(0.2, 1.4, 0.4, 1),
		box-shadow 0.35s,
		border-color 0.35s;

	&:hover {
		border-color: $amber;
		box-shadow:
			inset 0 0 0 0.4em rgba($night, 0.85),
			inset 0 0 0 calc(0.4em + 1px) rgba(#f3d892, 0.7),
			0 0 3em rgba($emerald, 0.28),
			0 1.6em 3em rgba(0, 0, 0, 0.7);
		translate: 0 -0.5em;
	}
}

.tiers__light {
	position: absolute;
	inset: 0.4em;
	z-index: -1;
	background: radial-gradient(circle 11em at var(--x, 50%) var(--y, 30%), rgba($emerald, 0.2), transparent 70%);
	opacity: 0;
	transition: opacity 0.35s;
	pointer-events: none;

	.tiers__item:hover & {
		opacity: 1;
	}
}

.tiers__added {
	position: absolute;
	bottom: 5.4em;
	left: 50%;
	color: $emerald;
	font-size: 2.2em;
	font-weight: 900;
	white-space: nowrap;
	text-transform: uppercase;
	text-shadow:
		0 0 0.4em rgba($emerald, 0.7),
		0 0.06em 0 rgba(0, 0, 0, 0.7);
	animation: tiers-added 1.2s ease-out forwards;
	pointer-events: none;
}

@keyframes tiers-added {
	0% {
		opacity: 0;
		transform: translate(-50%, 0.6em) scale(0.6);
	}

	20% {
		opacity: 1;
		transform: translate(-50%, 0) scale(1.1);
	}

	100% {
		opacity: 0;
		transform: translate(-50%, -2.6em) scale(1);
	}
}

@media (prefers-reduced-motion: reduce) {
	.tiers__item,
	.tiers__light,
	.tiers__image {
		transition: none;
	}

	.tiers__item:hover {
		translate: none;
	}

	.tiers__added {
		animation: none;
		transform: translate(-50%, -1em);
	}
}

.tiers__image {
	height: 9em;
	margin-top: -3.2em;
	object-fit: contain;
	filter: drop-shadow(0 0.8em 1em rgba(0, 0, 0, 0.6));
	transition: translate 0.45s cubic-bezier(0.2, 1.6, 0.4, 1), rotate 0.45s cubic-bezier(0.2, 1.6, 0.4, 1);

	.tiers__item:hover & {
		rotate: -4deg;
		translate: 0 -0.7em;
	}

	&--1 {
		transform: scale(0.62);
		transform-origin: 50% 100%;
	}

	&--2 {
		transform: scale(0.8);
		transform-origin: 50% 100%;
	}
}

.tiers__from {
	margin-top: 0.6em;
	color: $amber;
	font-size: 1.3em;
	font-weight: 700;
	letter-spacing: 0.08em;
	text-transform: uppercase;
}

.tiers__spins {
	@include numeral;

	font-size: 2em;
	line-height: 1;
	text-transform: uppercase;

	b {
		@include numeral;

		display: block;
		font-size: 3em;
		line-height: 0.95;
	}
}

.tiers__action {
	margin-top: 1.3em;
}

.tiers__rules {
	width: min(100%, 62em);
	margin-top: 3em;
	padding: 1.5em 1.6em 1.7em;
	border-top: 1px solid rgba(#f3d892, 0.4);
	border-bottom: 1px solid rgba(#f3d892, 0.4);
	background: rgba($night, 0.62);
	scroll-margin-top: 2em;
}

.tiers__heading {
	color: $emerald;
	font-size: 1.2em;
	font-weight: 800;
	letter-spacing: 0.2em;
	text-transform: uppercase;
}

.tiers__list {
	display: grid;
	grid-template-columns: repeat(3, 1fr);
	gap: 1em 2em;
	margin-top: 0.8em;
	font-size: 1.3em;
	font-weight: 700;
	line-height: 1.15;
	text-transform: uppercase;

	@include stacked {
		font-size: 1.1em;
	}

	@include narrow {
		grid-template-columns: 1fr;
	}
}
</style>
