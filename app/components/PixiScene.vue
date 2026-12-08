<template>
	<div ref="root" class="scene" aria-hidden="true"></div>
</template>

<script setup>
const props = defineProps({
	create: { type: Function, required: true },
	options: { type: Function, default: () => ({}) },
});

const emit = defineEmits(['ready']);
const root = ref(null);
const scene = shallowRef(null);
const motion = usePreferredReducedMotion();
let gone = false;

onMounted(async () => {
	const created = await props.create(root.value, { calm: motion.value === 'reduce', ...props.options() });
	if (gone) {
		created.destroy();
		return;
	}
	scene.value = created;
	emit('ready');
});

onBeforeUnmount(() => {
	gone = true;
	scene.value?.destroy();
});

defineExpose({ scene });
</script>

<style scoped lang="scss">
.scene {
	position: absolute;
	inset: 0;
	overflow: hidden;

	:deep(canvas) {
		display: block;
	}
}
</style>
