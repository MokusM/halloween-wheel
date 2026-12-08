<template>
	<SectionShell id="steps" :title="STEPS.title" :accent="STEPS.accent" :kicker="STEPS.kicker">
		<template #decor>
			<img class="steps__pumpkin" src="~/assets/img/pumpkin-2.webp" alt="" loading="lazy" />
		</template>
		<div class="steps">
			<span class="steps__line" data-reveal="line"></span>
			<ol ref="list" class="steps__list">
				<li v-for="(item, index) in STEPS.items" :key="item.title" class="steps__item">
					<span class="steps__number" data-reveal="ghost">{{ index + 1 }}</span>
					<img class="steps__image" :src="images[index]" alt="" loading="lazy" data-reveal="pop" />
					<div class="steps__body" data-reveal>
						<h3 class="steps__title">{{ item.title }}</h3>
						<p class="steps__text"><AccentText :text="item.text" :accent="item.accent" /></p>
					</div>
				</li>
			</ol>
			<nav class="steps__nav" :aria-label="STEPS.nav">
				<button
					v-for="(item, index) in STEPS.items"
					:key="item.title"
					class="steps__dot"
					:class="{ 'steps__dot--active': index === active }"
					type="button"
					:aria-label="`${STEPS.step} ${index + 1}`"
					:aria-current="index === active ? 'step' : null"
					@click="go(index)"
				>
					{{ index + 1 }}
				</button>
			</nav>
		</div>
	</SectionShell>
</template>

<script setup>
import first from '~/assets/img/step-1.webp';
import second from '~/assets/img/step-2.webp';
import third from '~/assets/img/step-3.webp';
import { STEPS } from '~/constants/sections';

const images = [first, second, third];
const list = ref(null);
const { x } = useScroll(list);
const { width } = useElementSize(list);

const step = computed(() => {
	const [one, two] = list.value?.children || [];
	return width.value && one && two ? two.offsetLeft - one.offsetLeft : 1;
});

const active = computed(() => Math.min(images.length - 1, Math.max(0, Math.round(x.value / step.value))));

const go = (index) => list.value.scrollTo({ left: index * step.value });
</script>

<style scoped lang="scss">
.steps {
	position: relative;
	width: 100%;
	margin-top: 3.4em;

	&::before {
		position: absolute;
		inset: -4em -10% -2em;
		background: radial-gradient(ellipse 50% 45% at 50% 35%, rgba(#3b2a6a, 0.55), transparent 70%);
		content: '';
		pointer-events: none;
	}

	@include stacked {
		margin-top: 2.2em;
	}
}

.steps__line {
	position: absolute;
	top: 6.5em;
	right: 16.7%;
	left: 16.7%;
	height: 0.4em;
	margin-top: -0.2em;
	background: radial-gradient(circle, rgba(#f3d892, 0.55) 0.14em, transparent 0.17em) 0 50% / 0.9em 100% repeat-x;
	transform-origin: 0 50%;

	&::after {
		position: absolute;
		top: 50%;
		left: 0;
		width: 2.4em;
		height: 2.4em;
		margin: -1.2em 0 0 -1.2em;
		background: radial-gradient(circle, rgba($emerald, 0.9) 0%, rgba($emerald, 0.35) 22%, transparent 60%);
		content: '';
		animation: steps-spark 5s ease-in-out infinite;
	}

	@include stacked {
		display: none;
	}
}

.steps__list {
	position: relative;
	display: grid;
	grid-template-columns: repeat(3, 1fr);
	gap: 2em;
	margin: 0;
	padding: 0;
	list-style: none;

	@include narrow {
		display: flex;
		gap: 1em;
		margin: -2em -1.2em 0;
		padding: 2em 9% 0;
		overflow-x: auto;
		scroll-behavior: smooth;
		scroll-snap-type: x mandatory;
		scrollbar-width: none;

		&::-webkit-scrollbar {
			display: none;
		}
	}
}

.steps__item {
	position: relative;
	display: flex;
	flex-direction: column;
	align-items: center;

	@include narrow {
		flex: 0 0 82%;
		scroll-snap-align: center;
	}
}

.steps__number {
	position: absolute;
	top: -0.16em;
	right: 50%;
	margin-right: 0.11em;
	color: transparent;
	font-size: 15em;
	font-weight: 900;
	line-height: 1;
	-webkit-text-stroke: 2px rgba(#f3d892, 0.28);

	@include stacked {
		font-size: 11em;
	}
}

.steps__image {
	position: relative;
	height: 13em;
	filter: drop-shadow(0 1em 1.4em rgba(0, 0, 0, 0.6));
	animation: steps-float 5s ease-in-out infinite;

	.steps__item:nth-child(2) & {
		animation-delay: -1.6s;
	}

	.steps__item:nth-child(3) & {
		animation-delay: -3.2s;
	}

	@include stacked {
		height: 10em;
	}
}

.steps__body {
	display: flex;
	flex-direction: column;
	align-items: center;
}

.steps__title {
	@include numeral;

	margin-top: 0.8em;
	font-size: 2.2em;
	line-height: 1.05;
	letter-spacing: 0.02em;
	text-transform: uppercase;

	@include stacked {
		font-size: 1.8em;
	}
}

.steps__text {
	max-width: 13em;
	margin-top: 0.4em;
	color: $bone;
	font-size: 1.4em;
	font-weight: 600;

	@include stacked {
		font-size: 1.15em;
	}
}

.steps__nav {
	display: none;

	@include narrow {
		display: flex;
		gap: 0.7em;
		justify-content: center;
		margin-top: 1.8em;
	}
}

.steps__dot {
	width: 2.6em;
	height: 2.6em;
	padding: 0;
	border: 2px solid rgba(#f3d892, 0.55);
	background: rgba($night, 0.6);
	color: $bone;
	font-size: 1em;
	font-weight: 900;
	cursor: pointer;
	transition:
		background 0.25s,
		color 0.25s,
		border-color 0.25s;

	&--active {
		border-color: $amber;
		background: linear-gradient(180deg, #ffe09a 0%, $amber 42%, $amber-deep 100%);
		color: $plum-ink;
	}

	&:focus-visible {
		outline: 2px solid $emerald;
		outline-offset: 3px;
	}
}

.steps__pumpkin {
	position: absolute;
	bottom: 4em;
	left: 2em;
	height: 12em;
	opacity: 0.9;
	filter: drop-shadow(0 0 2em rgba($emerald, 0.25));
	transform-origin: 50% 100%;
	animation: steps-sway 7s ease-in-out infinite;
	pointer-events: none;

	@media (max-width: 1340px) {
		display: none;
	}

	@include stacked {
		display: none;
	}

	@include narrow {
		display: block;
		right: 0.6em;
		bottom: 2.4em;
		left: auto;
		height: 6em;
	}
}

@keyframes steps-float {
	0%,
	100% {
		transform: translateY(0);
	}

	50% {
		transform: translateY(-0.6em);
	}
}

@keyframes steps-spark {
	0% {
		left: 0;
		opacity: 0;
	}

	15%,
	85% {
		opacity: 1;
	}

	100% {
		left: 100%;
		opacity: 0;
	}
}

@keyframes steps-sway {
	0%,
	100% {
		transform: rotate(-8deg);
	}

	50% {
		transform: rotate(-4deg) translateY(-0.3em);
	}
}

@media (prefers-reduced-motion: reduce) {
	.steps__image,
	.steps__pumpkin,
	.steps__line::after {
		animation: none;
	}

	.steps__pumpkin {
		transform: rotate(-8deg);
	}

	.steps__line::after {
		display: none;
	}

	.steps__list {
		scroll-behavior: auto;
	}

	.steps__dot {
		transition: none;
	}
}
</style>
