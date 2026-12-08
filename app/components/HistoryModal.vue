<template>
	<BaseModal :open="open" label="history-label" @close="emit('close')">
		<PosterTitle id="history-label" class="history__title" tag="h3" :text="WHEEL.history" />
		<ul v-if="items.length" class="history__list">
			<li v-for="(item, index) in items" :key="index" class="history__item" :class="{ 'history__item--empty': item.empty }">
				<span class="history__time">{{ item.time }}</span>
				<span>{{ item.text }}</span>
			</li>
		</ul>
		<p v-else class="history__none">{{ WHEEL.historyEmpty }}</p>
		<TicketButton class="history__button" @click="emit('close')">{{ PRIZE.close }}</TicketButton>
	</BaseModal>
</template>

<script setup>
import { PRIZE } from '~/constants/hero';
import { WHEEL } from '~/constants/wheel';

defineProps({
	open: { type: Boolean, default: false },
	items: { type: Array, required: true },
});

const emit = defineEmits(['close']);
</script>

<style scoped lang="scss">
.history__title {
	font-size: 2.2em;
}

.history__list {
	width: 100%;
	max-height: 40vh;
	margin-top: 1.2em;
	overflow-y: auto;
	text-align: left;
}

.history__item {
	display: flex;
	gap: 1em;
	padding: 0.55em 0.4em;
	border-top: 1px solid rgba(#f3d892, 0.18);
	font-size: 1.2em;
	font-weight: 700;
	text-transform: uppercase;

	&--empty {
		color: $muted;
		font-weight: 500;
	}
}

.history__time {
	color: $emerald;
	font-variant-numeric: tabular-nums;
}

.history__none {
	margin-top: 1.2em;
	color: $muted;
	font-size: 1.2em;
}

.history__button {
	margin-top: 1.8em;
}
</style>
