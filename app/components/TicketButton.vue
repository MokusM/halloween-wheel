<template>
	<span class="ticket">
		<component :is="href ? 'a' : 'button'" class="ticket__button" :href="href" :type="href ? null : 'button'" :disabled="!href && disabled">
			<span class="ticket__face"><slot /></span>
		</component>
	</span>
</template>

<script setup>
defineProps({
	href: { type: String, default: null },
	disabled: { type: Boolean, default: false },
});
</script>

<style scoped lang="scss">
.ticket {
	display: inline-block;
	filter: drop-shadow(0 0.5em 1.1em rgba($amber-deep, 0.45));
	transition: filter 0.3s;

	&:hover {
		filter: drop-shadow(0 0.5em 1.5em rgba($amber, 0.7));
	}
}

.ticket__button {
	display: block;
	padding: 0;
	border: 0;
	background: none;
	font-size: 1em;
	text-decoration: none;
	cursor: pointer;
	transition: transform 0.25s;

	&:hover:not(:disabled) {
		transform: translateY(-3px) rotate(-1.5deg);
	}

	&:active:not(:disabled) {
		transform: translateY(1px);
	}

	&:focus-visible {
		outline: 2px solid $emerald;
		outline-offset: 0.3em;
	}

	&:disabled {
		cursor: default;
		filter: saturate(0.5) brightness(0.8);
	}
}

.ticket__face {
	display: block;
	padding: 0.78em 2.35em 0.74em;
	background:
		linear-gradient(90deg, rgba($plum-ink, 0.35) 0 0.09em, transparent 0.09em) 1.3em 0 / 100% 100% no-repeat,
		linear-gradient(180deg, #ffe09a 0%, $amber 42%, $amber-deep 100%);
	color: $plum-ink;
	font-size: 1.28em;
	font-weight: 900;
	letter-spacing: 0.08em;
	text-transform: uppercase;
	white-space: nowrap;
	mask:
		radial-gradient(circle 0.48em at left center, transparent 97%, #000) left / 51% 100% no-repeat,
		radial-gradient(circle 0.48em at right center, transparent 97%, #000) right / 51% 100% no-repeat;
}

@media (prefers-reduced-motion: reduce) {
	.ticket,
	.ticket__button {
		transition: none;
	}
}
</style>
