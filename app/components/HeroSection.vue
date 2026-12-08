<template>
	<section ref="root" class="hero" :class="{ 'hero--ready': ready }" :style="stage">
		<PixiScene ref="view" :create="createHeroScene" :options="() => ({ onLayout: place })" @ready="start" />
		<div class="hero__shade"></div>
		<nav ref="crumbs" class="hero__crumbs" :aria-label="HERO.crumbsLabel">
			<a href="#">{{ HERO.crumbs[0] }}</a>
			<span>/</span>
			<span>{{ HERO.crumbs[1] }}</span>
		</nav>
		<a ref="language" class="hero__language" :href="HERO.language.href" :hreflang="HERO.language.lang" :lang="HERO.language.lang" :aria-label="HERO.language.label">{{ HERO.language.short }}</a>
		<div ref="content" class="hero__content">
			<h1 class="hero__title">
				<img src="~/assets/img/title.webp" :alt="HERO.title" width="1100" height="633" />
			</h1>
			<p class="hero__lead"><AccentText :text="HERO.lead" :accent="HERO.leadAccent" /></p>
			<TicketButton class="hero__action" href="#wheel">{{ HERO.cta }}</TicketButton>
			<a class="hero__rules" href="#rules">{{ HERO.rules }}</a>
		</div>
	</section>
</template>

<script setup>
import gsap from 'gsap';
import { HERO } from '~/constants/hero';
import { createHeroScene } from '~/scene/createHeroScene';

const root = ref(null);
const view = ref(null);
const crumbs = ref(null);
const language = ref(null);
const content = ref(null);
const ready = ref(false);
const stage = ref({});
const motion = usePreferredReducedMotion();
let context = null;

const place = (left, top) => {
	stage.value = { '--stage-left': `${Math.round(left)}px`, '--stage-top': `${Math.round(top)}px` };
};

const start = () => {
	ready.value = true;
	view.value.scene.intro();
	if (motion.value === 'reduce') {
		return;
	}
	context = gsap.context(() => {
		const [title, ...rest] = content.value.children;
		gsap.from(title, { opacity: 0, scale: 0.84, y: 40, filter: 'blur(14px)', duration: 1.3, ease: 'power3.out', delay: 0.35, clearProps: 'filter' });
		gsap.from([crumbs.value, language.value, ...rest], { opacity: 0, y: 26, duration: 0.8, ease: 'power2.out', stagger: 0.12, delay: 0.9 });
		gsap.fromTo(
			content.value,
			{ opacity: 1, yPercent: 0 },
			{ opacity: 0, yPercent: -16, ease: 'none', scrollTrigger: { trigger: root.value, start: 'top top', end: 'bottom 30%', scrub: true } },
		);
	}, root.value);
};

onBeforeUnmount(() => context?.revert());
</script>

<style scoped lang="scss">
.hero {
	position: relative;
	display: flex;
	align-items: center;
	height: 100svh;
	min-height: 600px;
	overflow: hidden;
	background: $night;

	@include hero-stacked {
		align-items: flex-start;
		justify-content: center;
		min-height: 640px;
	}
}

.hero__shade {
	position: absolute;
	inset: 0;
	background:
		linear-gradient(90deg, rgba($night, 0.82) 0%, rgba($night, 0.5) 26%, rgba($night, 0) 50%),
		linear-gradient(0deg, $night 0%, rgba($night, 0) 16%);
	pointer-events: none;

	@include hero-stacked {
		background:
			linear-gradient(180deg, rgba($night, 0.86) 0%, rgba($night, 0.55) 34%, rgba($night, 0) 52%),
			linear-gradient(0deg, $night 0%, rgba($night, 0) 12%);
	}
}

.hero__crumbs,
.hero__language {
	position: absolute;
	top: clamp(12px, 1.8vh, 28px);
	z-index: 1;
	color: $muted;
	font-size: clamp(12px, 0.84vw, 22px);
	font-weight: 500;
	letter-spacing: 0.04em;
	text-transform: uppercase;
	opacity: 0;

	.hero--ready & {
		opacity: 1;
	}
}

.hero__crumbs {
	left: clamp(16px, 6.5vw, 200px);
	display: flex;
	gap: 0.5em;

	a {
		text-underline-offset: 0.2em;
	}
}

.hero__language {
	right: clamp(16px, 6.5vw, 200px);
	color: $gold-light;
	font-weight: 800;
	letter-spacing: 0.12em;
	text-decoration: none;
	text-shadow:
		0 1px 2px rgba($night, 0.9),
		0 0 0.8em rgba($night, 0.95),
		0 0 1.6em rgba($night, 0.8);
	transition: color 0.2s;

	&:hover,
	&:focus-visible {
		color: #fff;
	}
}

.hero__content {
	position: relative;
	display: flex;
	flex-direction: column;
	align-items: center;
	width: 33.3em;
	margin-left: max(1.5em, calc((var(--stage-left, 42vw) - 33.3em) / 2));
	font-size: max(12px, min(calc(var(--stage-left, 42vw) / 44), 2.4vh));
	opacity: 0;
	text-align: center;

	.hero--ready & {
		opacity: 1;
	}

	@include hero-stacked {
		width: min(88vw, 22em);
		margin: clamp(40px, 6vh, 64px) 0 0;
		font-size: clamp(12px, min(4vw, calc((var(--stage-top, 46vh) - 7.5vh) / 25)), 24px);
	}
}

.hero__title {
	width: 100%;
	filter: drop-shadow(0 18px 30px rgba(0, 0, 0, 0.55));

	img {
		width: 100%;
		animation: title-glow 4.2s ease-in-out infinite;
	}
}

.hero__lead {
	@include outline(0.05em);

	max-width: 15em;
	margin-top: 0.5em;
	font-size: 2em;
	font-weight: 800;
	line-height: 1.12;
	letter-spacing: 0.02em;
	text-transform: uppercase;

	@include hero-stacked {
		font-size: 1.4em;
	}
}

.hero__action {
	margin-top: 1.8em;
}

.hero__rules {
	margin-top: 0.9em;
	font-weight: 600;
	letter-spacing: 0.04em;
	text-underline-offset: 0.22em;
	transition: color 0.2s;

	&:hover {
		color: $emerald;
	}

	@include hero-stacked {
		margin-top: 0.65em;
		font-size: 1.07em;
	}
}

@keyframes title-glow {
	0%,
	100% {
		filter: drop-shadow(0 0 0 rgba($emerald, 0));
	}

	50% {
		filter: drop-shadow(0 0 22px rgba($emerald, 0.42));
	}
}

@media (prefers-reduced-motion: reduce) {
	.hero__title img {
		animation: none;
	}

	.hero__rules {
		transition: none;
	}
}
</style>
