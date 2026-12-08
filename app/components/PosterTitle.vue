<template>
	<div class="heading">
		<p v-if="kicker" class="heading__kicker"><span>{{ kicker }}</span></p>
		<component :is="tag" class="heading__text" :data-text="text"><span v-for="(part, index) in parts" :key="index" class="heading__part" :class="{ 'heading__part--accent': part.accent }">{{ part.text }}</span></component>
	</div>
</template>

<script setup>
const props = defineProps({
	text: { type: String, required: true },
	accent: { type: String, default: '' },
	kicker: { type: String, default: '' },
	tag: { type: String, default: 'h2' },
});

const parts = computed(() => splitAccent(props.text, props.accent));
</script>

<style scoped lang="scss">
.heading {
	display: flex;
	flex-direction: column;
	align-items: center;
	text-align: center;

	&::after {
		width: 3.4em;
		max-width: 100%;
		height: 0.34em;
		margin-top: 0.2em;
		background: url('~/assets/img/flourish.svg') center / contain no-repeat;
		content: '';
		filter: drop-shadow(0 0.03em 0.04em rgba(0, 0, 0, 0.9));
	}
}

.heading__kicker {
	margin-bottom: 0.5em;
	color: $gold-light;
	font-size: 0.24em;
	font-weight: 800;
	letter-spacing: 0.34em;
	text-transform: uppercase;
	white-space: nowrap;
	text-shadow: 0 0.1em 0.4em rgba(0, 0, 0, 0.9);

	@include stacked {
		font-size: 0.3em;
	}

	span {
		margin-right: -0.34em;
	}
}

.heading__text {
	position: relative;
	z-index: 0;
	isolation: isolate;
	font-family: $display;
	font-size: 1em;
	font-weight: 700;
	line-height: 1.04;
	text-transform: uppercase;
	text-wrap: balance;

	&::before,
	&::after {
		position: absolute;
		inset: 0;
		content: attr(data-text);
	}

	&::before {
		z-index: -2;
		color: $plum-rim;
		text-shadow:
			0 0.04em 0 #33102f,
			0 0.08em 0 #260b23,
			0 0.12em 0 #1a0618,
			0 0.2em 0.35em rgba(0, 0, 0, 0.85),
			0 0 0.8em rgba($emerald, 0.3);
		-webkit-text-stroke: 0.15em $plum-rim;
	}

	&::after {
		z-index: -1;
		color: #c98a2e;
		-webkit-text-stroke: 0.05em #e2a94c;
	}
}

.heading__part {
	background: $face-bone;
	background-clip: text;
	color: transparent;
	-webkit-box-decoration-break: clone;
	box-decoration-break: clone;

	&--accent {
		background-image: $face-gold;
	}
}
</style>
