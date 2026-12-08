<template>
	<template v-for="(part, index) in parts" :key="index"><em v-if="part.accent" class="accent">{{ part.text }}</em><template v-else>{{ part.text }}</template></template>
</template>

<script setup>
const props = defineProps({
	text: { type: String, required: true },
	accent: { type: String, default: '' },
});

const parts = computed(() => splitAccent(props.text, props.accent));
</script>

<style scoped lang="scss">
.accent {
	color: $amber;
	font-style: normal;
	font-weight: 800;
}
</style>
