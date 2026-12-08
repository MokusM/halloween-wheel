<template>
	<SectionShell id="prizes" :title="PRIZES.title" :accent="PRIZES.accent" :kicker="PRIZES.kicker" :plate="plate" :plate-small="plateSmall">
		<div class="prizes">
			<div class="prizes__super" data-reveal>
				<div class="prizes__stage">
					<span class="prizes__smoke"></span>
					<span class="prizes__smoke prizes__smoke--second"></span>
					<span class="prizes__smoke prizes__smoke--third"></span>
					<img class="prizes__phone" src="~/assets/img/superprize.webp" alt="" width="891" height="1100" loading="lazy" data-reveal="pop" />
				</div>
				<p class="prizes__label">{{ PRIZES.super.label }}</p>
				<PosterTitle class="prizes__name" tag="h3" :text="PRIZES.super.title" :accent="PRIZES.super.accent" />
				<p class="prizes__text"><AccentText :text="PRIZES.super.text" :accent="PRIZES.super.textAccent" /></p>
			</div>
			<div class="prizes__side">
				<ul class="prizes__facts" data-reveal>
					<li v-for="item in PRIZES.facts" :key="item.text" class="prizes__fact">
						<b>{{ item.value }}</b>
						<span>{{ item.text }}</span>
					</li>
				</ul>
				<div class="prizes__board" data-reveal>
					<div ref="tabs" class="prizes__tabs" role="tablist" @keydown="move">
						<button
							v-for="tab in PRIZES.tabs"
							:id="`tab-${tab.id}`"
							:key="tab.id"
							class="prizes__tab"
							:class="{ 'prizes__tab--active': tab.id === active.id }"
							type="button"
							role="tab"
							:tabindex="tab.id === active.id ? 0 : -1"
							:aria-selected="tab.id === active.id"
							aria-controls="prizes-panel"
							@click="active = tab"
						>
							{{ tab.label }}
						</button>
					</div>
					<div id="prizes-panel" class="prizes__panel" role="tabpanel" :aria-labelledby="`tab-${active.id}`">
						<img :key="active.id" class="prizes__icon" :src="icons[active.id]" alt="" loading="lazy" />
						<ul :key="active.id" class="prizes__values">
							<li v-for="item in active.values" :key="item.value">
								<b>{{ item.value }}</b>
								<span>{{ item.caption }}</span>
							</li>
						</ul>
					</div>
				</div>
			</div>
		</div>
	</SectionShell>
</template>

<script setup>
import plateSmall from '~/assets/img/booth-small.webp';
import plate from '~/assets/img/booth.webp';
import bonus from '~/assets/img/reward-cashback.webp';
import points from '~/assets/img/reward-points.webp';
import spins from '~/assets/img/reward-spins.webp';
import { PRIZES } from '~/constants/sections';

const icons = { points, spins, bonus };
const tabs = ref(null);
const active = shallowRef(PRIZES.tabs[0]);

const KEYS = {
	ArrowRight: (index, count) => (index + 1) % count,
	ArrowLeft: (index, count) => (index - 1 + count) % count,
	Home: () => 0,
	End: (index, count) => count - 1,
};

const move = (event) => {
	const next = KEYS[event.key];
	if (!next) {
		return;
	}
	event.preventDefault();
	const index = next(PRIZES.tabs.indexOf(active.value), PRIZES.tabs.length);
	active.value = PRIZES.tabs[index];
	tabs.value.children[index].focus();
};
</script>

<style scoped lang="scss">
.prizes {
	display: grid;
	grid-template-columns: 0.9fr 1.1fr;
	gap: 1.8em;
	align-items: stretch;
	width: min(100%, 66em);
	margin-top: 6em;

	@include stacked {
		grid-template-columns: 1fr;
		width: min(100%, 22em);
		margin-top: 7em;
	}
}

.prizes__super {
	@include poster;

	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: flex-end;
	padding: 0 1.6em 2.2em;
}

.prizes__stage {
	position: relative;
	display: flex;
	justify-content: center;
	margin-top: -4.6em;
}

.prizes__smoke {
	position: absolute;
	top: 30%;
	left: 50%;
	width: 12em;
	height: 12em;
	margin: -6em 0 0 -6em;
	border-radius: 50%;
	background: radial-gradient(circle, rgba($emerald, 0.42) 0%, rgba($emerald, 0.14) 45%, transparent 70%);
	filter: blur(1.2em);
	mix-blend-mode: screen;
	animation: prizes-smoke 7s ease-in-out infinite;
	pointer-events: none;

	&--second {
		top: 55%;
		width: 10em;
		height: 10em;
		margin: -5em 0 0 -9em;
		animation-duration: 9s;
		animation-delay: -3s;
	}

	&--third {
		top: 50%;
		width: 9em;
		height: 9em;
		margin: -4.5em 0 0 0;
		animation-duration: 8s;
		animation-delay: -5s;
	}
}

.prizes__phone {
	position: relative;
	width: 17em;
	filter: drop-shadow(0 1em 1.6em rgba(0, 0, 0, 0.6));
	animation: prizes-float 6s ease-in-out infinite;

	@include stacked {
		width: 13em;
	}
}

.prizes__label {
	margin-top: 0.4em;
	color: $emerald;
	font-size: 1.2em;
	font-weight: 800;
	letter-spacing: 0.2em;
	text-transform: uppercase;
}

.prizes__name {
	margin-top: 0.1em;
	font-size: 2.8em;
}

.prizes__text {
	margin-top: 0.4em;
	font-size: 1.2em;
	font-weight: 600;
}

.prizes__side {
	display: flex;
	flex-direction: column;
	gap: 1.8em;
}

.prizes__facts {
	display: grid;
	grid-template-columns: 1fr 1fr;
	gap: 1.8em;
}

.prizes__fact {
	@include poster;

	display: flex;
	flex-direction: column;
	align-items: center;
	padding: 1.3em 1em 1.5em;
	font-size: 1.2em;
	font-weight: 700;
	text-transform: uppercase;

	b {
		@include numeral;

		font-size: 3.6em;
		line-height: 1;
	}
}

.prizes__board {
	@include poster;

	display: flex;
	flex: 1;
	flex-direction: column;
	padding: 1.4em 1.6em 1.8em;
}

.prizes__tabs {
	display: flex;
	border-bottom: 1px solid rgba(#f3d892, 0.3);
}

.prizes__tab {
	flex: 1;
	padding: 0.5em 0.4em 0.6em;
	border: 0;
	border-bottom: 3px solid transparent;
	background: none;
	color: $muted;
	font-size: 1.3em;
	font-weight: 800;
	letter-spacing: 0.08em;
	text-transform: uppercase;
	cursor: pointer;
	transition:
		color 0.2s,
		border-color 0.2s;

	&:hover {
		color: $bone;
	}

	&:focus-visible {
		outline: 2px solid $emerald;
		outline-offset: -2px;
	}

	&--active {
		border-color: $amber;
		color: $cream;
	}
}

.prizes__panel {
	display: flex;
	flex: 1;
	gap: 1.4em;
	align-items: center;
	justify-content: center;
	margin-top: 1.4em;

	@include stacked {
		flex-direction: column;
		gap: 0.8em;
	}
}

.prizes__icon {
	flex: none;
	height: 7.5em;
	filter: drop-shadow(0 0.6em 1em rgba(0, 0, 0, 0.6));
	animation: prizes-icon 0.5s cubic-bezier(0.2, 1.6, 0.4, 1);

	@include stacked {
		height: 4.6em;
	}
}

.prizes__values {
	display: flex;
	flex-wrap: wrap;
	gap: 0.8em 1.6em;
	justify-content: center;

	li {
		display: flex;
		flex-direction: column;
		align-items: center;
		color: $muted;
		font-weight: 700;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		animation: prizes-show 0.45s ease-out backwards;

		@for $i from 2 through 4 {
			&:nth-child(#{$i}) {
				animation-delay: #{($i - 1) * 0.06}s;
			}
		}
	}

	b {
		@include numeral;

		font-size: 3em;
		line-height: 1;

		@include stacked {
			font-size: 2.4em;
		}
	}
}

@keyframes prizes-show {
	from {
		opacity: 0;
		transform: translateY(0.6em);
	}
}

@keyframes prizes-icon {
	from {
		opacity: 0;
		transform: scale(0.6) rotate(-12deg);
	}
}

@keyframes prizes-float {
	0%,
	100% {
		transform: translateY(0) rotate(0);
	}

	50% {
		transform: translateY(-0.5em) rotate(-1deg);
	}
}

@keyframes prizes-smoke {
	0%,
	100% {
		opacity: 0.55;
		transform: translate(0, 0) scale(1);
	}

	33% {
		opacity: 0.95;
		transform: translate(1.4em, -1.6em) scale(1.18);
	}

	66% {
		opacity: 0.7;
		transform: translate(-1.2em, -0.6em) scale(0.92);
	}
}

@media (prefers-reduced-motion: reduce) {
	.prizes__tab {
		transition: none;
	}

	.prizes__phone,
	.prizes__smoke,
	.prizes__icon,
	.prizes__values li {
		animation: none;
	}
}
</style>
