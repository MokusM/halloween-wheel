<template>
	<footer ref="root" class="footer">
		<PosterTitle class="footer__title" :text="FOOTER.title" :accent="FOOTER.accent" :kicker="FOOTER.kicker" data-reveal />
		<TicketButton class="footer__action" href="#wheel" data-reveal>{{ FOOTER.cta }}</TicketButton>
		<div class="footer__ground">
			<span class="footer__fog"></span>
			<img class="footer__hill" src="~/assets/img/silhouette.webp" alt="" width="2688" height="666" loading="lazy" />
			<span
				v-for="(spot, index) in FOOTER.lanterns"
				:key="index"
				class="footer__glow"
				:style="{ left: `${spot.left}%`, top: `${spot.top}%`, animationDelay: `${index * -1.3}s` }"
			></span>
			<span class="footer__fog footer__fog--front"></span>
		</div>
		<p class="footer__note">{{ FOOTER.note }}</p>
	</footer>
</template>

<script setup>
import { FOOTER } from '~/constants/sections';

const root = ref(null);

useReveal(root);
</script>

<style scoped lang="scss">
.footer {
	position: relative;
	display: flex;
	flex-direction: column;
	align-items: center;
	padding-top: 5em;
	overflow: hidden;
	background: linear-gradient(180deg, $night 0%, #1a1438 70%, #2a1a4a 100%);
	font-size: clamp(14px, 0.94vw, 26px);
	text-align: center;

	@include stacked {
		padding-top: 3.4em;
		font-size: clamp(14px, 3.9vw, 20px);
	}
}

.footer__title {
	padding: 0 0.1em;
	font-size: 3.9em;

	@include stacked {
		font-size: 2.4em;
	}
}

.footer__action {
	position: relative;
	z-index: 1;
	margin-top: 1.6em;
	font-size: 1.15em;
}

.footer__ground {
	position: relative;
	flex: none;
	width: 100%;
	min-width: 720px;
	margin-top: -2em;
	pointer-events: none;
}

.footer__hill {
	position: relative;
	width: 100%;
	max-width: none;
}

.footer__fog {
	position: absolute;
	bottom: 0;
	left: 0;
	width: 200%;
	height: 58%;
	background:
		radial-gradient(ellipse 30% 55% at 30% 75%, rgba(#79d9d0, 0.14), transparent 70%),
		radial-gradient(ellipse 24% 45% at 78% 65%, rgba(#5b4a94, 0.26), transparent 70%);
	background-size: 25% 100%;
	animation: footer-fog 60s linear infinite;

	&--front {
		height: 34%;
		opacity: 0.8;
		animation-duration: 38s;
		animation-direction: reverse;
	}
}

.footer__glow {
	position: absolute;
	width: 8%;
	aspect-ratio: 1;
	background: radial-gradient(circle, rgba(#ffb44a, 0.6) 0%, rgba(#ff7a1e, 0.22) 32%, transparent 68%);
	mix-blend-mode: screen;
	translate: -50% -50%;
	animation: footer-flicker 3.1s linear infinite;
}

.footer__note {
	position: absolute;
	right: 0;
	bottom: 0.8em;
	left: 0;
	z-index: 1;
	color: $muted;
	font-size: max(12px, 0.8em);
	letter-spacing: 0.04em;
}

@keyframes footer-fog {
	to {
		transform: translateX(-50%);
	}
}

@keyframes footer-flicker {
	0%,
	100% {
		opacity: 0.8;
	}

	9% {
		opacity: 0.5;
	}

	13% {
		opacity: 0.95;
	}

	31% {
		opacity: 0.7;
	}

	34% {
		opacity: 1;
	}

	58% {
		opacity: 0.75;
	}

	62% {
		opacity: 0.95;
	}

	81% {
		opacity: 0.55;
	}
}

@media (prefers-reduced-motion: reduce) {
	.footer__fog,
	.footer__glow {
		animation: none;
	}
}
</style>
