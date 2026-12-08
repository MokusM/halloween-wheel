<template>
	<Teleport to="body">
		<Transition name="modal" @after-enter="focus" @after-leave="restore">
			<div v-if="open" class="modal" @click.self="emit('close')">
				<div
					ref="panel"
					class="modal__panel"
					role="dialog"
					aria-modal="true"
					:aria-labelledby="label"
					@keydown.esc="emit('close')"
					@keydown.tab.prevent="cycle"
				>
					<slot />
				</div>
			</div>
		</Transition>
	</Teleport>
</template>

<script setup>
const props = defineProps({
	open: { type: Boolean, default: false },
	label: { type: String, required: true },
});

const emit = defineEmits(['close']);
const panel = ref(null);
let opener = null;

const controls = () => [...panel.value.querySelectorAll('button, a[href]')];

const focus = () => controls()[0]?.focus();

const cycle = (event) => {
	const items = controls();
	const index = items.indexOf(document.activeElement);
	items[(index + (event.shiftKey ? -1 : 1) + items.length) % items.length]?.focus();
};

const restore = () => opener?.focus();

watch(
	() => props.open,
	(open) => {
		if (open) {
			opener = document.activeElement;
		}
		document.documentElement.classList.toggle('locked', open);
	},
);

onBeforeUnmount(() => document.documentElement.classList.remove('locked'));
</script>

<style scoped lang="scss">
.modal {
	position: fixed;
	inset: 0;
	z-index: 10;
	display: flex;
	align-items: center;
	justify-content: center;
	padding: 24px;
	background: rgba($night, 0.74);
	font-size: clamp(14px, min(1.05vw, 2vh), 28px);
	backdrop-filter: blur(6px);
}

.modal__panel {
	position: relative;
	display: flex;
	flex-direction: column;
	align-items: center;
	width: min(100%, 27em);
	padding: 2.6em 2em;
	border: 2px solid #b98a3a;
	border-radius: 0.5em;
	background: radial-gradient(120% 90% at 50% 0%, #4a1a45 0%, #1d1535 55%, $night 100%);
	box-shadow:
		inset 0 0 0 0.4em rgba($night, 0.85),
		inset 0 0 0 calc(0.4em + 1px) rgba(#f3d892, 0.45),
		0 0 5em rgba($emerald, 0.22),
		0 1.6em 3.4em rgba(0, 0, 0, 0.7);
	text-align: center;
}

.modal-enter-active,
.modal-leave-active {
	transition: opacity 0.3s;

	.modal__panel {
		transition: transform 0.45s cubic-bezier(0.2, 1.5, 0.4, 1);
	}
}

.modal-enter-from,
.modal-leave-to {
	opacity: 0;

	.modal__panel {
		transform: translateY(1.5em) scale(0.86);
	}
}

@media (prefers-reduced-motion: reduce) {
	.modal-enter-active,
	.modal-leave-active {
		transition: none;

		.modal__panel {
			transition: none;
		}
	}
}
</style>
