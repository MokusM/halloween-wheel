<template>
	<main>
		<HeroSection />
		<StepsSection />
		<WheelSection />
		<TiersSection />
		<PrizesSection />
		<FooterSection />
	</main>
</template>

<script setup>
import { META } from '~/constants/hero';
import { LANGUAGE } from '~/utils/language';

useHead({
	htmlAttrs: { lang: LANGUAGE },
	title: META.title,
	meta: [{ name: 'description', content: META.description }],
});
</script>
