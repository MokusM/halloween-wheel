<template>
	<BaseModal :open="Boolean(sector)" label="prize-label" @close="emit('close')">
		<div v-if="shown" class="prize" :class="{ 'prize--empty': shown.empty }">
			<span class="prize__rays"></span>
			<img class="prize__seal" src="~/assets/img/wheel-hub.webp" alt="" width="172" height="172" />
			<p id="prize-label" class="prize__label">{{ shown.empty ? PRIZE.empty : PRIZE.won }}</p>
			<p class="prize__value">{{ shown.result }}</p>
			<TicketButton class="prize__button" @click="emit('close')">{{ shown.empty ? PRIZE.close : PRIZE.take }}</TicketButton>
		</div>
	</BaseModal>
</template>

<script setup>
import { PRIZE } from '~/constants/hero';

const props = defineProps({
	sector: { type: Object, default: null },
});

const emit = defineEmits(['close']);
const shown = ref(null);

watch(
	() => props.sector,
	(sector) => {
		shown.value = sector || shown.value;
	},
);
</script>

<style scoped lang="scss">
.prize {
	display: flex;
	flex-direction: column;
	align-items: center;
	padding-top: 2em;
}

.prize__rays {
	position: absolute;
	top: 6.2em;
	left: 50%;
	width: 30em;
	height: 30em;
	margin: -15em 0 0 -15em;
	background: repeating-conic-gradient(from 0deg, rgba($emerald, 0.2) 0deg 9deg, transparent 9deg 20deg);
	mask: radial-gradient(circle, #000 0%, transparent 64%);
	animation: prize-rays 26s linear infinite;
	pointer-events: none;

	.prize--empty & {
		display: none;
	}
}

.prize__seal {
	position: absolute;
	top: -3.4em;
	left: 50%;
	width: 6.8em;
	margin-left: -3.4em;
	filter: drop-shadow(0 0.5em 1em rgba(0, 0, 0, 0.7));
}

.prize__label {
	position: relative;
	color: $muted;
	font-size: 1.15em;
	font-weight: 600;
	letter-spacing: 0.14em;
	text-transform: uppercase;
}

.prize__value {
	@include numeral;

	position: relative;
	margin-top: 0.12em;
	font-size: 4.2em;
	line-height: 1.05;
	letter-spacing: 0.01em;
	text-transform: uppercase;

	.prize--empty & {
		color: $bone;
		font-size: 2.3em;
	}
}

.prize__button {
	position: relative;
	margin-top: 1.9em;
}

@keyframes prize-rays {
	to {
		transform: rotate(360deg);
	}
}

@media (prefers-reduced-motion: reduce) {
	.prize__rays {
		animation: none;
	}
}
</style>
