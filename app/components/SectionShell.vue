<template>
	<section :id="id" ref="root" class="shell">
		<div v-if="plate" class="shell__plate">
			<picture data-plate>
				<source :srcset="plateSmall" media="(max-width: 800px)" />
				<img :src="plate" alt="" width="2688" height="1152" loading="lazy" />
			</picture>
		</div>
		<slot name="decor" />
		<div class="shell__inner">
			<PosterTitle class="shell__title" :text="title" :accent="accent" :kicker="kicker" data-reveal />
			<p v-if="note" class="shell__note" data-reveal><AccentText :text="note" :accent="noteAccent" /></p>
			<slot />
		</div>
	</section>
</template>

<script setup>
defineProps({
	id: { type: String, required: true },
	title: { type: String, required: true },
	accent: { type: String, default: '' },
	kicker: { type: String, default: '' },
	note: { type: String, default: '' },
	noteAccent: { type: String, default: '' },
	plate: { type: String, default: '' },
	plateSmall: { type: String, default: '' },
});

const root = ref(null);

useReveal(root);
</script>

<style scoped lang="scss">
.shell {
	position: relative;
	padding: 7em 0 7.5em;
	overflow: hidden;
	background: $night;
	font-size: clamp(14px, 0.94vw, 26px);
	container-type: inline-size;

	@include stacked {
		padding: 4.5em 0 5em;
		font-size: clamp(14px, 3.9vw, 20px);
	}
}

.shell__plate {
	position: absolute;
	inset: 0;
	overflow: hidden;

	picture {
		position: absolute;
		inset: -6% 0;
		display: block;
	}

	img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	&::after {
		position: absolute;
		inset: 0;
		background:
			linear-gradient(180deg, $night 0%, rgba($night, 0) 22%, rgba($night, 0) 78%, $night 100%),
			rgba($night, 0.5);
		content: '';
	}
}

.shell__inner {
	position: relative;
	display: flex;
	flex-direction: column;
	align-items: center;
	width: min(100% - 2.4em, 78em);
	margin: 0 auto;
	text-align: center;
}

.shell__title {
	font-size: 3.9em;

	@include stacked {
		font-size: 2.4em;
	}
}

.shell__note {
	max-width: 26em;
	margin-top: 1em;
	color: $bone;
	font-size: 1.4em;
	font-weight: 600;
	text-shadow: 0 2px 12px rgba(0, 0, 0, 0.8);

	@include stacked {
		font-size: 1.1em;
	}
}
</style>
